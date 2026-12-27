import { Sparkles } from "lucide-react";
import NavbarClient from "./NavbarClient";
import CategoryNav from "./CategoryNav";

export default function Header() {
  return (
    <header className="w-full">
      <NavbarClient />
      <div className="w-full h-[30px] px-4 flex items-center justify-center relative z-30">
        <p className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold text-emerald-800 dark:text-emerald-300 tracking-wide whitespace-nowrap">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          <span>রেডি-টু-কুক · ফিশ ও শাক-সবজি</span>
        </p>
      </div>
      <CategoryNav />
    </header>
  );
}
