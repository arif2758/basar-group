import React from "react";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { dbConnect } from "@/lib/db";
import { User as UserModel } from "@/models/User";
import { FamilyMemberModel } from "@/models/FamilyMember";
import { FamilyRequestModel } from "@/models/FamilyRequest";
import { Product as ProductModel } from "@/models/Product";
import { Order as OrderModel } from "@/models/Order";
import { BookBorrow } from "@/models/BookBorrow";
import { FoundationProject } from "@/models/FoundationProject";
import { FoundationDonation } from "@/models/FoundationDonation";
import { FoundationAidRequest } from "@/models/FoundationAidRequest";
import { ITCourse } from "@/models/ITCourse";
import { ITCourseEnrollment } from "@/models/ITCourseEnrollment";
import { ITJob } from "@/models/ITJob";
import AdminOverviewClient, {
  AdminStatsData,
} from "@/components/admin/AdminOverviewClient";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = {
  title: "সেন্ট্রাল অ্যাডমিন কন্ট্রোল",
  description: "বাছার গ্রুপের ৪টি ডিপার্টমেন্ট ও ফ্যামিলি ট্রির সেন্ট্রাল অ্যাডমিন প্যানেল",
};

export default async function AdminOverviewPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login?callbackUrl=/admin");
  }

  const userRole = session.user.role as string | undefined;
  const isAdmin = userRole === "ADMIN" || userRole === "admin";
  if (!isAdmin) {
    redirect("/dashboard");
  }

  const ACTIVE_BORROW_STATUSES = [
    "approved",
    "accepted",
    "dispatched",
    "in_transit",
    "delivered",
    "in_return",
    "overdue",
  ];

  let stats: AdminStatsData = {
    totalUsers: 0,
    totalFamilyMembers: 0,
    pendingFamilyRequests: 0,
    totalProducts: 0,
    totalOrders: 0,
    pendingOrders: 0,
    totalBorrows: 0,
    pendingBorrows: 0,
    activeBorrows: 0,
    activeFoundationProjects: 0,
    pendingDonations: 0,
    pendingAidRequests: 0,
    totalITCourses: 0,
    totalITEnrollments: 0,
    pendingITEnrollments: 0,
    activeITJobs: 0,
    recentFamilyRequests: [],
    recentOrders: [],
    recentBorrows: [],
  };

  try {
    await dbConnect();

    const [
      totalUsers,
      totalFamilyMembers,
      pendingFamilyRequests,
      totalProducts,
      totalOrders,
      pendingOrders,
      totalBorrows,
      pendingBorrows,
      activeBorrows,
      activeFoundationProjects,
      pendingDonations,
      pendingAidRequests,
      totalITCourses,
      totalITEnrollments,
      pendingITEnrollments,
      activeITJobs,
      recentFamilyReqs,
      recentOrdersRaw,
      recentBorrowsRaw,
    ] = await Promise.all([
      UserModel.countDocuments().catch(() => 0),
      FamilyMemberModel.countDocuments().catch(() => 0),
      FamilyRequestModel.countDocuments({ status: "pending" }).catch(() => 0),
      ProductModel.countDocuments().catch(() => 0),
      OrderModel.countDocuments().catch(() => 0),
      OrderModel.countDocuments({ orderStatus: "pending" }).catch(() => 0),
      BookBorrow.countDocuments().catch(() => 0),
      BookBorrow.countDocuments({ status: "pending" }).catch(() => 0),
      BookBorrow.countDocuments({ status: { $in: ACTIVE_BORROW_STATUSES } }).catch(() => 0),
      FoundationProject.countDocuments({ status: "active" }).catch(() => 0),
      FoundationDonation.countDocuments({ status: "pending" }).catch(() => 0),
      FoundationAidRequest.countDocuments({ status: "pending" }).catch(() => 0),
      ITCourse.countDocuments().catch(() => 0),
      ITCourseEnrollment.countDocuments({ status: { $ne: "cancelled" } }).catch(() => 0),
      ITCourseEnrollment.countDocuments({ status: "pending" }).catch(() => 0),
      ITJob.countDocuments({ status: "active" }).catch(() => 0),
      FamilyRequestModel.find({ status: "pending" })
        .sort({ createdAt: -1 })
        .limit(4)
        .lean()
        .catch(() => []),
      OrderModel.find({})
        .sort({ createdAt: -1 })
        .limit(4)
        .select("_id orderNumber customerPhone total subtotal orderStatus createdAt")
        .lean()
        .catch(() => []),
      BookBorrow.find({ status: "pending" })
        .sort({ createdAt: -1 })
        .limit(5)
        .lean()
        .catch(() => []),
    ]);

    stats = {
      totalUsers,
      totalFamilyMembers,
      pendingFamilyRequests,
      totalProducts,
      totalOrders,
      pendingOrders,
      totalBorrows,
      pendingBorrows,
      activeBorrows,
      activeFoundationProjects,
      pendingDonations,
      pendingAidRequests,
      totalITCourses,
      totalITEnrollments,
      pendingITEnrollments,
      activeITJobs,
      recentFamilyRequests: recentFamilyReqs.map((r: any) => ({
        _id: r._id.toString(),
        title: r.title || "সদস্য আবেদন",
        parentKey: r.parentKey || "",
        parentName: r.parentName || "",
        status: r.status || "pending",
        createdAt: r.createdAt ? new Date(r.createdAt).toISOString() : "",
      })),
      recentOrders: recentOrdersRaw.map((o: any) => ({
        _id: o._id.toString(),
        orderNumber: o.orderNumber || "",
        customerPhone: o.customerPhone || "",
        totalAmount: o.total ?? o.subtotal ?? 0,
        status: o.orderStatus || "pending",
        createdAt: o.createdAt ? new Date(o.createdAt).toISOString() : "",
      })),
      recentBorrows: recentBorrowsRaw.map((b: any) => ({
        _id: b._id.toString(),
        borrowCode: b.borrowCode || "",
        recipientName: b.shippingAddress?.recipientName || b.user?.name || "",
        phone: b.shippingAddress?.phone || b.user?.phone || "",
        bookTitles: (b.items || []).map((i: any) => i.title).join(", "),
        status: b.status || "pending",
        createdAt: b.createdAt ? new Date(b.createdAt).toISOString() : "",
      })),
    };
  } catch (error) {
    console.error("Error fetching admin stats:", error);
  }

  const adminName =
    session.user.name ||
    (session.user as { fullname?: string }).fullname ||
    "সুপার অ্যাডমিন";

  return <AdminOverviewClient stats={stats} adminName={adminName} />;
}
