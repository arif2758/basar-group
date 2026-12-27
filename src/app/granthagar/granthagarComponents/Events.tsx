"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP, ScrollTrigger } from "@/utils/mockGsap";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import {
  Calendar,
  Trophy,
  Clock,
  Users,
  Gift,
  Star,
  MapPin,
  BookOpen,
  Info,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const Events: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 12,
    hours: 6,
    minutes: 23,
    seconds: 45,
  });

  const containerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const quizSpotlightRef = useRef<HTMLDivElement>(null);
  const pastWinnersRef = useRef<HTMLDivElement>(null);
  const upcomingEventsRef = useRef<HTMLDivElement>(null);

  // Timer effect using GSAP
  useScrollAnimation();
  useGSAP(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return {
            ...prev,
            days: prev.days - 1,
            hours: 23,
            minutes: 59,
            seconds: 59,
          };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const currentQuiz = {
    title: "ডিসেম্বর রিডিং চ্যালেঞ্জ কুইজ",
    date: "২০ ডিসেম্বর, ২০২৬",
    time: "সন্ধ্যা 7:00 - রাত 8:30",
    location: "অনলাইন (Zoom এর মাধ্যমে)",
    participants: 145,
    maxParticipants: 200,
    prizes: [
      {
        position: "১ম স্থান",
        reward: "বিশেষ বই সেট ও সম্মাননা স্মারক",
        value: "৳১,৫০০ মানের",
      },
      { position: "২য় স্থান", reward: "বই ক্রয়ের ভাউচার ও সনদ", value: "৳১,০০০" },
      {
        position: "৩য় স্থান",
        reward: "পছন্দের ২টি বই ও সনদ",
        value: "৳৫০০ মানের",
      },
    ],
    topics: [
      "The Alchemist by Paulo Coelho",
      "Sapiens by Yuval Noah Harari",
      "Atomic Habits by James Clear",
      "1984 by George Orwell",
    ],
    registrationDeadline: "১৮ ডিসেম্বর, ২০২৬",
  };

  const pastWinners = [
    {
      month: "নভেম্বর ২০২৬",
      quiz: "Philosophy & Self-Development Quiz",
      winners: [
        {
          name: "সারাহ আহমেদ",
          position: "১ম",
          prize: "বিশেষ বই সেট",
          university: "শ্রীনগর সরকারি কলেজ",
        },
        {
          name: "করিম হাসান",
          position: "২য়",
          prize: "বই ভাউচার (৳৫০০)",
          university: "বালাশুর উচ্চ বিদ্যালয়",
        },
        {
          name: "নাদিয়া খান",
          position: "৩য়",
          prize: "সম্মাননা সনদ ও বই",
          university: "স্থানীয় শিক্ষার্থী",
        },
      ],
    },
    {
      month: "অক্টোবর ২০২৬",
      quiz: "বিজ্ঞান ও সাধারণ জ্ঞান কুইজ",
      winners: [
        {
          name: "আহমেদ রহমান",
          position: "১ম",
          prize: "বিশেষ বই সেট",
          university: "স্থানীয় শিক্ষার্থী",
        },
        {
          name: "ফাতিমা আলী",
          position: "২য়",
          prize: "বই ভাউচার (৳৫০০)",
          university: "শ্রীনগর সরকারি কলেজ",
        },
        {
          name: "মাহমুদ হাসান",
          position: "৩য়",
          prize: "সম্মাননা সনদ ও বই",
          university: "বালাশুর উচ্চ বিদ্যালয়",
        },
      ],
    },
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: "বুক ক্লাব: 'The Alchemist' নিয়ে উন্মুক্ত আলোচনা",
      date: "১৫ জানুয়ারি, ২০২৭",
      time: "সন্ধ্যা ৬:০০ - ৭:৩০",
      location: "বাছার বাড়ি ক্যাম্পাস, উত্তর বালাশুর",
      type: "বুক ক্লাব",
      participants: 25,
      maxParticipants: 30,
      description:
        "পাওলো কোয়েলহোর অমর সৃষ্টির গভীর দর্শন ও তাৎপর্য নিয়ে সহ-পাঠকদের সাথে প্রাণবন্ত আলোচনায় যোগ দিন।",
    },
    {
      id: 2,
      title: "স্পিড রিডিং ও দ্রুত পাঠ কর্মশালা",
      date: "২০ জানুয়ারি, ২০২৭",
      time: "দুপুর 2:00 - বিকাল 5:00",
      location: "অনলাইন",
      type: "ওয়ার্কশপ",
      participants: 67,
      maxParticipants: 100,
      description:
        "পড়ার গতি দ্বিগুণ করার পাশাপাশি অর্থ ও ভাবার্থ নিখুঁতভাবে ধারণ করার আধুনিক কৌশল শিখুন।",
    },
    {
      id: 3,
      title: "লেখক সম্মিলনী ও আড্ডা: সমকালীন সাহিত্যিকদের সাথে",
      date: "৫ ফেব্রুয়ারি, ২০২৭",
      time: "বিকাল 4:00 - সন্ধ্যা 6:00",
      location: "বাছার বাড়ি ক্যাম্পাস, উত্তর বালাশুর",
      type: "লেখক আড্ডা",
      participants: 42,
      maxParticipants: 80,
      description:
        "দেশের খ্যাতিমান লেখকদের সাথে সরাসরি দেখা করুন এবং তাদের সাহিত্য ও লেখালেখির অভিজ্ঞতা জানুন।",
    },
  ];

  useScrollAnimation();
  useGSAP(() => {
    // Header animations
    const headerTl = gsap.timeline();
    headerTl
      .from("[data-header-title]", {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power3.out",
      })
      .from("[data-header-desc]", {
        opacity: 0,
        y: 20,
        duration: 0.6,
        ease: "power2.out",
      }, "-=0.4");

    // Quiz spotlight animation
    gsap.from("[data-quiz-spotlight]", {
      scrollTrigger: {
        trigger: quizSpotlightRef.current,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
      opacity: 0,
      scale: 0.98,
      y: 40,
      duration: 0.8,
      ease: "power3.out",
    });

    // Countdown timer animation
    gsap.from("[data-countdown-item]", {
      scrollTrigger: {
        trigger: quizSpotlightRef.current,
        start: "top 70%",
        toggleActions: "play none none reverse",
      },
      opacity: 0,
      scale: 0.8,
      duration: 0.5,
      stagger: 0.1,
      ease: "back.out(1.7)",
    });

    // Past winners animation
    gsap.from("[data-winners-section]", {
      scrollTrigger: {
        trigger: pastWinnersRef.current,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: "power3.out",
    });

    // Upcoming events animation
    gsap.from("[data-events-section]", {
      scrollTrigger: {
        trigger: upcomingEventsRef.current,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: "power3.out",
    });

  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="min-h-screen bg-slate-50 dark:bg-[#070b14] text-slate-900 dark:text-white transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Header */}
        <div ref={headerRef} className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-950/50 border border-sky-200/80 dark:border-sky-800/50 text-sky-700 dark:text-sky-300 text-[11px] font-semibold mb-3">
            <Info className="w-3.5 h-3.5 shrink-0" />
            <span>নমুনা সূচি — আসল ইভেন্ট ও কুইজের তারিখ ঘোষণা হলে এখানে আপডেট হবে</span>
          </div>
          <h1 data-header-title className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-2.5">
            ইভেন্ট ও মাসিক কুইজ প্রতিযোগিতা
          </h1>
          <p data-header-desc className="text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
            আমাদের কমিউনিটি ইভেন্টে অংশ নিন, মাসিক কুইজে মেধা যাচাই করে জিতে নিন আকর্ষণীয় পুরস্কার এবং যুক্ত হোন বইপ্রেমীদের সাথে।
          </p>
        </div>

        {/* Current Quiz Spotlight */}
        <div ref={quizSpotlightRef} data-quiz-spotlight className="bg-slate-900 dark:bg-[#141414] border border-slate-800 dark:border-[#303030] rounded-2xl shadow-sm p-6 sm:p-10 mb-12 text-white">
          <div data-quiz-content>
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center p-2 bg-amber-500/10 rounded-xl mb-3 text-amber-400">
                <Trophy className="w-6 h-6" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                {currentQuiz.title}
              </h2>
              <p className="text-slate-300 dark:text-slate-400 text-sm sm:text-base">
                আপনার মেধা যাচাই করুন এবং জিতে নিন দারুণ সব পুরস্কার!
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Quiz Details */}
              <div className="space-y-6">
                <div className="bg-slate-800/80 dark:bg-[#1a1a1a] rounded-xl p-5 sm:p-6 border border-slate-700/60 dark:border-[#303030]">
                  <h3 className="text-base font-semibold mb-4 flex items-center space-x-2 text-white">
                    <Calendar className="w-4 h-4 text-amber-400" />
                    <span>কুইজের বিবরণ</span>
                  </h3>
                  <div className="space-y-2.5 text-slate-300 text-sm">
                    <div className="flex items-center space-x-2.5">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      <span>{currentQuiz.date}</span>
                    </div>
                    <div className="flex items-center space-x-2.5">
                      <Clock className="w-4 h-4 text-slate-400" />
                      <span>{currentQuiz.time}</span>
                    </div>
                    <div className="flex items-center space-x-2.5">
                      <MapPin className="w-4 h-4 text-slate-400" />
                      <span>{currentQuiz.location}</span>
                    </div>
                    <div className="flex items-center space-x-2.5">
                      <Users className="w-4 h-4 text-slate-400" />
                      <span>
                        {currentQuiz.maxParticipants} জনের মধ্যে {currentQuiz.participants} জন নিবন্ধিত
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-slate-700/60 dark:border-[#303030]">
                    <div className="flex justify-between text-xs text-slate-400 mb-1.5">
                      <span>নিবন্ধন অগ্রগতি</span>
                      <span>
                        {Math.round(
                          (currentQuiz.participants / currentQuiz.maxParticipants) * 100
                        )}
                        %
                      </span>
                    </div>
                    <div className="w-full bg-slate-700/60 dark:bg-[#262626] rounded-full h-2">
                      <div
                        style={{
                          width: `${(currentQuiz.participants / currentQuiz.maxParticipants) * 100}%`,
                        }}
                        className="bg-emerald-500 h-2 rounded-full transition-all duration-500"
                      ></div>
                    </div>
                  </div>
                </div>

                {/* Quiz Topics */}
                <div className="bg-slate-800/80 dark:bg-[#1a1a1a] rounded-xl p-5 sm:p-6 border border-slate-700/60 dark:border-[#303030]">
                  <h4 className="text-base font-semibold mb-3 flex items-center space-x-2 text-white">
                    <BookOpen className="w-4 h-4 text-emerald-400" />
                    <span>কুইজের নির্ধারিত বিষয়সমূহ</span>
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {currentQuiz.topics.map((topic, index) => (
                      <div
                        key={index}
                        className="bg-slate-700/40 dark:bg-[#141414] rounded-lg p-2.5 text-xs text-slate-300 border border-slate-600/40 dark:border-[#303030]"
                      >
                        {topic}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Countdown & Prizes */}
              <div className="space-y-6">
                {/* Countdown Timer */}
                <div className="bg-slate-800/80 dark:bg-[#1a1a1a] rounded-xl p-5 sm:p-6 text-center border border-slate-700/60 dark:border-[#303030]">
                  <h3 className="text-sm font-semibold mb-4 flex items-center justify-center space-x-2 text-white">
                    <Clock className="w-4 h-4 text-amber-400" />
                    <span>কুইজ শুরু হতে বাকি</span>
                  </h3>

                  <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
                    <div data-countdown-item className="bg-slate-700/40 dark:bg-[#141414] rounded-lg p-2.5 sm:p-3 border border-slate-600/40 dark:border-[#303030]">
                      <div className="text-xl sm:text-2xl font-bold text-amber-400">
                        {timeLeft.days.toLocaleString("bn-BD")}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">দিন</div>
                    </div>
                    <div data-countdown-item className="bg-slate-700/40 dark:bg-[#141414] rounded-lg p-2.5 sm:p-3 border border-slate-600/40 dark:border-[#303030]">
                      <div className="text-xl sm:text-2xl font-bold text-amber-400">
                        {timeLeft.hours.toLocaleString("bn-BD")}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">ঘণ্টা</div>
                    </div>
                    <div data-countdown-item className="bg-slate-700/40 dark:bg-[#141414] rounded-lg p-2.5 sm:p-3 border border-slate-600/40 dark:border-[#303030]">
                      <div className="text-xl sm:text-2xl font-bold text-amber-400">
                        {timeLeft.minutes.toLocaleString("bn-BD")}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">মিনিট</div>
                    </div>
                    <div data-countdown-item className="bg-slate-700/40 dark:bg-[#141414] rounded-lg p-2.5 sm:p-3 border border-slate-600/40 dark:border-[#303030]">
                      <div className="text-xl sm:text-2xl font-bold text-amber-400">
                        {timeLeft.seconds.toLocaleString("bn-BD")}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">সেকেন্ড</div>
                    </div>
                  </div>
                </div>

                {/* Prizes */}
                <div className="bg-slate-800/80 dark:bg-[#1a1a1a] rounded-xl p-5 sm:p-6 border border-slate-700/60 dark:border-[#303030]">
                  <h3 className="text-sm font-semibold mb-3 flex items-center space-x-2 text-white">
                    <Gift className="w-4 h-4 text-amber-400" />
                    <span>পুরস্কারসমূহ</span>
                  </h3>
                  <div className="space-y-2">
                    {currentQuiz.prizes.map((prize, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between bg-slate-700/40 dark:bg-[#141414] rounded-lg p-3 border border-slate-600/40 dark:border-[#303030]"
                      >
                        <div>
                          <span className="font-semibold text-xs text-slate-200">{prize.position}</span>
                          <div className="text-xs text-slate-400">
                            {prize.reward}
                          </div>
                        </div>
                        <div className="text-amber-400 font-bold text-xs">
                          {prize.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/granthagar/membership#apply"
                style={{ backgroundColor: "#059669", color: "#ffffff", borderColor: "transparent" }}
                className="inline-flex items-center justify-center hover:brightness-110 px-7 py-3 rounded-xl font-bold text-sm transition-all shadow-sm active:scale-[0.99]"
              >
                এখনই নিবন্ধন করুন
              </Link>
              <Link
                href="/granthagar/reading-tracker"
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.12)",
                  color: "#ffffff",
                  border: "1px solid rgba(255, 255, 255, 0.16)",
                }}
                className="inline-flex items-center justify-center hover:brightness-125 px-7 py-3 rounded-xl font-semibold text-sm transition-all"
              >
                নিয়মাবলী ও প্রস্তুতি
              </Link>
            </div>
          </div>
        </div>

        {/* Past Winners */}
        <div ref={pastWinnersRef} data-winners-section className="bg-white dark:bg-[#141414] rounded-2xl shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] border border-slate-200 dark:border-[#303030] p-6 sm:p-8 mb-12">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-8 text-center flex items-center justify-center space-x-2">
            <Star className="w-5 h-5 text-amber-400 fill-current" />
            <span>বিগত কুইজের বিজয়ী পাঠকগণ</span>
          </h2>

          <div className="space-y-8">
            {pastWinners.map((contest, index) => (
              <div
                key={index}
                className="border-b border-slate-100 dark:border-[#262626] pb-8 last:border-b-0"
              >
                <div className="text-center mb-6">
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                    {contest.quiz}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{contest.month}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {contest.winners.map((winner, winnerIndex) => (
                    <div
                      key={winnerIndex}
                      className="text-center p-5 rounded-xl border border-slate-200 dark:border-[#303030] bg-slate-50 dark:bg-[#1a1a1a]"
                    >
                      <div className="w-9 h-9 rounded-full flex items-center justify-center mx-auto mb-2 text-white font-bold text-xs bg-emerald-600">
                        {winnerIndex + 1}
                      </div>
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-0.5 text-sm">
                        {winner.name}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">
                        {winner.university}
                      </p>
                      <div className="inline-block px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 border border-amber-200/60 dark:border-amber-900/40">
                        {winner.prize}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Events */}
        <div ref={upcomingEventsRef} data-events-section className="bg-white dark:bg-[#141414] rounded-2xl shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] border border-slate-200 dark:border-[#303030] p-6 sm:p-8">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-8 text-center">
            আসন্ন ইভেন্ট ও পাঠচক্র
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.map((event) => (
              <div
                key={event.id}
                className="bg-slate-50 dark:bg-[#1a1a1a] border border-slate-200 dark:border-[#303030] rounded-xl p-5 shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] hover:shadow-[0_6px_16px_0_rgba(0,0,0,0.08)] flex flex-col justify-between transition-all duration-200"
              >
                <div>
                  <div className="mb-3">
                    <span className="px-2.5 py-0.5 rounded text-xs font-medium bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/30">
                      {event.type}
                    </span>
                  </div>

                  <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-2">
                    {event.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-xs mb-4 leading-relaxed">
                    {event.description}
                  </p>

                  <div className="space-y-1.5 text-xs text-slate-500 dark:text-slate-400 mb-4">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>{event.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="w-3.5 h-3.5 text-slate-400" />
                      <span>
                        {event.maxParticipants} জনের মধ্যে {event.participants} জন নিবন্ধিত
                      </span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="flex justify-between text-xs text-slate-400 mb-1">
                      <span>নিবন্ধন</span>
                      <span>
                        {Math.round((event.participants / event.maxParticipants) * 100)}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-[#262626] rounded-full h-1.5">
                      <div
                        style={{ width: `${(event.participants / event.maxParticipants) * 100}%` }}
                        className="bg-emerald-500 h-1.5 rounded-full"
                      ></div>
                    </div>
                  </div>
                </div>

                <Link
                  href="/granthagar/membership#apply"
                  style={{ backgroundColor: "#059669", color: "#ffffff", borderColor: "transparent" }}
                  className="flex items-center justify-center w-full h-10 hover:brightness-110 rounded-xl font-bold text-xs shadow-sm transition-all active:scale-[0.99]"
                >
                  নিবন্ধন করুন
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Events;