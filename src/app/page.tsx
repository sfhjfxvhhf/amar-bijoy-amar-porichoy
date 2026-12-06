"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type ShowcaseItem = {
  id: string;
  design: string;
  designName: string;
  name: string;
  district: string;
  imageUrl: string;
  isUserCreated?: boolean;
};

const sampleConfigs = [
  {
    id: "sample-1",
    design: "hero",
    designName: "🇧🇩 বিজয়ের আবেগ",
    name: "তানভীর আহমেদ",
    district: "ঢাকা",
    caption: "১৬ ডিসেম্বর মানে লাল-সবুজের গর্বে বুক ভরে নিশ্বাস নেওয়ার দিন।",
    shirtColor: "#0a5c38",
  },
  {
    id: "sample-2",
    design: "memorial",
    designName: "🏛️ স্মৃতিসৌধ",
    name: "নুসরাত জাহান",
    district: "চট্টগ্রাম",
    caption: "বিজয়ের এই দিনে বিনম্র শ্রদ্ধা সকল বীর শহীদদের প্রতি।",
    shirtColor: "#9e1c28",
  },
  {
    id: "sample-3",
    design: "map",
    designName: "🗺️ বিজয়ের মানচিত্র",
    name: "রাফি উল ইসলাম",
    district: "সিলেট",
    caption: "লাখো প্রাণের বিনিময়ে অর্জিত আমাদের এই স্বাধীন বাংলাদেশ।",
    shirtColor: "#144973",
  },
  {
    id: "sample-4",
    design: "spotlight",
    designName: "✨ লাল-সবুজ গর্ব",
    name: "সুমাইয়া আক্তার",
    district: "খুলনা",
    caption: "লাল-সবুজের পতাকা উড়ছে, আর আমার বুকের ভেতরেও।",
    shirtColor: "#b82535",
  },
  {
    id: "sample-5",
    design: "portrait",
    designName: "🖼️ প্রিমিয়াম পোর্ট্রেট",
    name: "মাহমুদুল হাসান",
    district: "রাজশাহী",
    caption: "বাঙালির অস্তিত্ব, মর্যাদা ও চিরন্তন অহংকারের নাম ১৬ ডিসেম্বর।",
    shirtColor: "#0d452f",
  },
  {
    id: "sample-6",
    design: "heritage",
    designName: "📜 ঐতিহাসিক ঐতিহ্য",
    name: "আরিফুল ইসলাম",
    district: "বরিশাল",
    caption: "এক সাগর রক্তের বিনিময়ে অর্জিত বাংলার স্বাধীনতা চিরঅম্লান।",
    shirtColor: "#6e4726",
  },
];

// হোমপেজের শোকেসের জন্য লাইভ স্যাম্পল পোস্টার জেনারেটর (৩৬০x৪৫০ মিনিয়েচার)
function createSamplePosterDataUrl(cfg: (typeof sampleConfigs)[number]): string {
  const canvas = document.createElement("canvas");
  canvas.width = 360;
  canvas.height = 450;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  ctx.scale(360 / 1080, 450 / 1350);

  const W = 1080;
  const H = 1350;
  const displayFont = '"Hind Siliguri", system-ui, sans-serif';
  const serifFont = '"Noto Serif Bengali", "Hind Siliguri", serif';

  function roundPath(x: number, y: number, w: number, h: number, r: number) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.arcTo(x + w, y, x + w, y + rad, rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.arcTo(x + w, y + h, x + w - rad, y + h, rad);
    ctx.lineTo(x + rad, y + h);
    ctx.arcTo(x, y + h, x, y + h - rad, rad);
    ctx.lineTo(x, y + rad);
    ctx.arcTo(x, y, x + rad, y, rad);
    ctx.closePath();
  }

  function text(
    val: string,
    x: number,
    y: number,
    size: number,
    color: string,
    font = displayFont
  ) {
    ctx.save();
    ctx.font = `700 ${size}px ${font}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = color;
    ctx.fillText(val, x, y, 920);
    ctx.restore();
  }

  function drawSampleAvatar(
    x: number,
    y: number,
    w: number,
    h: number,
    circle: boolean,
    border: string
  ) {
    ctx.save();
    if (circle) {
      ctx.beginPath();
      ctx.arc(x + w / 2, y + h / 2, Math.min(w, h) / 2, 0, Math.PI * 2);
    } else {
      roundPath(x, y, w, h, 30);
    }
    ctx.save();
    ctx.clip();

    const bg = ctx.createLinearGradient(x, y, x, y + h);
    bg.addColorStop(0, "#d8eadf");
    bg.addColorStop(1, "#a9ceb9");
    ctx.fillStyle = bg;
    ctx.fillRect(x, y, w, h);

    // সুন্দর ভেক্টর পোর্ট্রেট অবয়ব
    ctx.fillStyle = cfg.shirtColor;
    ctx.beginPath();
    ctx.arc(x + w / 2, y + h * 0.96, w * 0.42, Math.PI, 0);
    ctx.fill();

    ctx.fillStyle = "#e0ac8b";
    ctx.beginPath();
    ctx.arc(x + w / 2, y + h * 0.41, w * 0.17, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#1b2822";
    ctx.beginPath();
    ctx.arc(x + w / 2, y + h * 0.36, w * 0.175, Math.PI, 0);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = border;
    ctx.lineWidth = 12;
    ctx.stroke();
    ctx.restore();
  }

  // প্রতিটি টেমপ্লেটের স্বতন্ত্র মিনি প্রিভিউ
  if (cfg.design === "heritage") {
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#f7ebd0");
    bg.addColorStop(1, "#dfc286");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "#0e4d30";
    ctx.lineWidth = 14;
    ctx.strokeRect(36, 36, 1008, 1278);

    text("আমাদের গৌরব", 540, 185, 68, "#0e4d30", serifFont);
    text("বিজয়ের ইতিহাস", 540, 275, 88, "#a61b26", serifFont);
    drawSampleAvatar(100, 380, 420, 460, false, "#9c6f34");

    ctx.fillStyle = "#006a4e";
    ctx.fillRect(670, 420, 200, 120);
    ctx.fillStyle = "#f42a41";
    ctx.beginPath();
    ctx.arc(760, 480, 38, 0, Math.PI * 2);
    ctx.fill();

    text("শ্রদ্ধা ও ভালোবাসায়", 770, 640, 42, "#a61b26", serifFont);
    ctx.fillStyle = "#0e4d30";
    roundPath(92, 920, 896, 185, 22);
    ctx.fill();
    text(cfg.name, 540, 990, 62, "#fff7df", serifFont);
    text(cfg.district, 540, 1060, 38, "#f3cf7c");
  } else if (cfg.design === "portrait") {
    const bg = ctx.createRadialGradient(540, 480, 60, 540, 675, 860);
    bg.addColorStop(0, "#0d452f");
    bg.addColorStop(1, "#020f0a");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "#e3bb62";
    ctx.lineWidth = 12;
    roundPath(36, 36, 1008, 1278, 24);
    ctx.stroke();

    text("১৬ ডিসেম্বর • মহান বিজয় দিবস", 540, 175, 36, "#f7dc8d");
    text("আমার বাংলাদেশ", 540, 252, 74, "#ffffff");
    drawSampleAvatar(250, 325, 580, 540, false, "#e3bb62");

    ctx.fillStyle = "#cc1928";
    roundPath(350, 840, 380, 56, 28);
    ctx.fill();
    text("বিজয়ের শুভেচ্ছা", 540, 868, 30, "#ffffff");

    text(cfg.name, 540, 975, 70, "#f7dc8d");
    text(cfg.district, 540, 1048, 42, "#ffffff");
  } else if (cfg.design === "memorial") {
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, "#021810");
    bg.addColorStop(0.5, "#073d28");
    bg.addColorStop(1, "#021a11");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = "#cf1c2b";
    ctx.beginPath();
    ctx.arc(540, 510, 145, 0, Math.PI * 2);
    ctx.fill();

    // স্মৃতিসৌধের স্তম্ভ
    [320, 240, 165, 95, 45].forEach((hw, i) => {
      ctx.fillStyle = i % 2 === 0 ? "#efe3c6" : "#cbb78c";
      ctx.beginPath();
      ctx.moveTo(540 - hw, 600);
      ctx.lineTo(540, 480 - i * 60);
      ctx.lineTo(540 + hw, 600);
      ctx.closePath();
      ctx.fill();
    });

    text("মহান বিজয় দিবস", 540, 150, 82, "#ffffff");
    drawSampleAvatar(95, 675, 375, 365, false, "#ffffff");

    ctx.fillStyle = "rgba(3,22,15,0.65)";
    roundPath(500, 690, 485, 340, 28);
    ctx.fill();
    text("শ্রদ্ধায় অবনত", 742, 850, 52, "#ffe4a0");

    text(cfg.name, 540, 1125, 66, "#ffffff");
    text(cfg.district, 540, 1195, 40, "#ffe4a0");
  } else if (cfg.design === "map") {
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#021c13");
    bg.addColorStop(0.5, "#084b30");
    bg.addColorStop(1, "#021810");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = "#d92030";
    ctx.beginPath();
    ctx.arc(780, 500, 150, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#087b48";
    ctx.strokeStyle = "#f5d482";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(640, 270);
    ctx.lineTo(940, 390);
    ctx.lineTo(900, 770);
    ctx.lineTo(660, 710);
    ctx.lineTo(580, 470);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    text("বিজয়ের মানচিত্র", 540, 150, 84, "#ffffff");
    drawSampleAvatar(88, 285, 430, 490, false, "#ffffff");

    ctx.fillStyle = "rgba(2,20,13,0.65)";
    roundPath(88, 850, 904, 310, 28);
    ctx.fill();
    text(cfg.name, 540, 1030, 66, "#ffffff");
    text(cfg.district, 540, 1105, 40, "#f5d482");
  } else if (cfg.design === "spotlight") {
    ctx.fillStyle = "#042317";
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = "#c91826";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(440, 0);
    ctx.lineTo(0, 360);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#08663a";
    ctx.beginPath();
    ctx.moveTo(1080, 940);
    ctx.lineTo(1080, 1350);
    ctx.lineTo(600, 1350);
    ctx.closePath();
    ctx.fill();

    text("লাল-সবুজের", 540, 145, 56, "#ffe4a0");
    text("বিজয় গর্ব", 540, 232, 92, "#ffffff");
    drawSampleAvatar(300, 305, 480, 480, true, "#ffffff");

    text(cfg.name, 540, 1020, 68, "#ffffff");
    text(cfg.district, 540, 1095, 42, "#ffe4a0");
  } else {
    // hero
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#003927");
    bg.addColorStop(0.55, "#087542");
    bg.addColorStop(1, "#02261b");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    text("১৬ ডিসেম্বর", 540, 115, 62, "#ffffff");
    text("মহান", 540, 205, 84, "#ffe6a0");
    text("বিজয় দিবস", 540, 305, 104, "#ffffff");

    ctx.fillStyle = "#e21b2d";
    ctx.fillRect(0, 880, W, 55);
    ctx.fillStyle = "#087b45";
    ctx.fillRect(0, 935, W, 55);

    drawSampleAvatar(92, 420, 455, 455, true, "#ffffff");
    ctx.fillStyle = "rgba(2,24,16,0.45)";
    roundPath(575, 470, 425, 340, 28);
    ctx.fill();
    text("শ্রদ্ধা", 787, 575, 70, "#ffe6a0");
    text("ভালোবাসা", 787, 670, 64, "#ffffff");

    text(cfg.name, 540, 1072, 70, "#ffffff");
    text(cfg.district, 540, 1148, 44, "#ffe6a0");
  }

  text("আমার বিজয়, আমার পরিচয়", 540, 1255, 34, cfg.design === "heritage" ? "#0e4d30" : "#ffffff");
  return canvas.toDataURL("image/jpeg", 0.86);
}

export default function HomePage() {
  const [posters, setPosters] = useState<ShowcaseItem[]>([]);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    let active = true;

    const buildShowcase = () => {
      // ১. ইউজারের নিজের ব্রাউজারে সেভ হওয়া পোস্টার (যদি থাকে)
      let userPosters: ShowcaseItem[] = [];
      try {
        const raw = localStorage.getItem("amar_bijoy_gallery");
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            userPosters = parsed.filter(
              (item) => item && typeof item.imageUrl === "string"
            );
          }
        }
      } catch {
        // localStorage পাওয়া না গেলে ইগনোর করবে
      }

      // ২. ৬টি আসল ডিজাইনের লাইভ স্যাম্পল পোস্টার
      const samples: ShowcaseItem[] = sampleConfigs.map((cfg) => ({
        id: cfg.id,
        design: cfg.design,
        designName: cfg.designName,
        name: cfg.name,
        district: cfg.district,
        imageUrl: createSamplePosterDataUrl(cfg),
      }));

      if (active) {
        setPosters([...userPosters, ...samples]);
      }
    };

    // বাংলা ফন্ট লোড হওয়ার পর স্যাম্পল পোস্টার তৈরি করা
    const linkId = "victory-poster-google-fonts";
    if (!document.getElementById(linkId)) {
      const link = document.createElement("link");
      link.id = linkId;
      link.rel = "stylesheet";
      link.href =
        "https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@500;600;700&family=Noto+Serif+Bengali:wght@600;700&display=swap";
      link.onload = () => {
        if (document.fonts) {
          Promise.all([
            document.fonts.load('700 40px "Hind Siliguri"'),
            document.fonts.load('700 40px "Noto Serif Bengali"'),
          ])
            .then(buildShowcase)
            .catch(buildShowcase);
        } else {
          buildShowcase();
        }
      };
      document.head.appendChild(link);
    }

    buildShowcase();

    return () => {
      active = false;
    };
  }, []);

  // ডান থেকে বামে নিরবচ্ছিন্ন স্লাইডের জন্য ২ বার তালিকা নেওয়া হয়েছে
  const marqueeList = posters.length > 0 ? [...posters, ...posters] : [];

  return (
    <div className="min-h-screen bg-[#021a11] text-white">
      {/* ডান থেকে বামে চলমান Marquee Animation */}
      <style>{`
        @keyframes marqueeRTL {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        .animate-marquee-rtl {
          animation: marqueeRTL 34s linear infinite;
        }
      `}</style>

      {/* নেভিগেশন বার */}
      <header className="sticky top-0 z-30 border-b border-emerald-800/60 bg-[#021a11]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl">🇧🇩</span>
            <div>
              <p className="text-base font-bold leading-tight text-white sm:text-lg">
                আমার বিজয়, আমার পরিচয়
              </p>
              <p className="text-[11px] text-amber-200/90">
                মহান বিজয় দিবস পোস্টার মেকার
              </p>
            </div>
          </div>

          <Link
            href="/editor"
            className="rounded-xl bg-gradient-to-r from-red-600 to-red-700 px-4 py-2 text-xs font-bold text-white shadow-lg transition hover:from-red-500 hover:to-red-600 active:scale-95 sm:text-sm"
          >
            🎨 পোস্টার বানান
          </Link>
        </div>
      </header>

      {/* হিরো সেকশন */}
      <section className="relative overflow-hidden px-4 pb-10 pt-10 text-center sm:pt-14">
        {/* পেছনের লাল-সবুজ আভা */}
        <div className="pointer-events-none absolute left-1/2 top-12 h-72 w-72 -translate-x-1/2 rounded-full bg-red-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -left-20 top-24 h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl" />

        <div className="relative mx-auto max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-emerald-900/70 px-4 py-1.5 text-xs font-bold text-amber-200 shadow">
            🚩 ১৬ ডিসেম্বর • মহান বিজয় দিবস
          </span>

          <h1 className="mt-5 text-3xl font-extrabold leading-snug text-white sm:text-5xl">
            নিজের ছবি দিয়ে তৈরি করুন{" "}
            <span className="bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-200 bg-clip-text text-transparent">
              বিজয় দিবসের
            </span>{" "}
            প্রিমিয়াম পোস্টার
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-emerald-100/90 sm:text-base">
            ৬টি প্রফেশনাল ডিজাইন, বাছাই করা বাংলা ক্যাপশন এবং ১ ক্লিকেই হাই-কোয়ালিটি
            ডাউনলোড ও ছবিসহ শেয়ার লিংক তৈরি করুন—সম্পূর্ণ বিনামূল্যে!
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/editor"
              className="rounded-2xl bg-gradient-to-r from-emerald-500 to-green-600 px-7 py-4 text-base font-bold text-white shadow-xl shadow-emerald-950/60 transition hover:from-emerald-400 hover:to-green-500 active:scale-95"
            >
              ✨ এখনই নিজের পোস্টার তৈরি করুন →
            </Link>

            <a
              href="#showcase"
              className="rounded-2xl border border-amber-300/40 bg-white/5 px-6 py-4 text-sm font-bold text-amber-100 transition hover:bg-white/10"
            >
              👇 তৈরিকৃত পোস্টার দেখুন
            </a>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* ডান থেকে বামে চলমান পোস্টার শোকেস (Marquee Section) */}
      {/* ================================================================= */}
      <section id="showcase" className="relative py-8">
        <div className="mx-auto mb-5 flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4">
          <div>
            <h2 className="text-xl font-bold text-amber-200 sm:text-2xl">
              🇧🇩 মানুষের তৈরি বিজয় পোস্টার
            </h2>
            <p className="mt-1 text-xs text-emerald-200/80 sm:text-sm">
              পোস্টারগুলো ডান থেকে বামে যাচ্ছে • পছন্দের ডিজাইনে ক্লিক করে নিজেরটা বানান
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            className="cursor-pointer rounded-xl border border-emerald-700 bg-emerald-900/70 px-3.5 py-2 text-xs font-bold text-emerald-100 hover:bg-emerald-800"
          >
            {isPaused ? "▶ চালু করুন" : "⏸ থামিয়ে দেখুন"}
          </button>
        </div>

        {/* ডান থেকে বামে চলমান স্লাইডার কন্টেইনার */}
        <div
          className="relative w-full overflow-hidden py-3"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* দুই পাশের হালকা ফেইড ইফেক্ট */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#021a11] to-transparent sm:w-24" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#021a11] to-transparent sm:w-24" />

          {marqueeList.length === 0 ? (
            <div className="mx-auto flex max-w-6xl gap-4 overflow-hidden px-4">
              {[1, 2, 3, 4].map((skeleton) => (
                <div
                  key={skeleton}
                  className="h-72 w-52 shrink-0 animate-pulse rounded-2xl bg-emerald-900/50 sm:w-60"
                />
              ))}
            </div>
          ) : (
            <div
              className="animate-marquee-rtl flex w-max gap-4 px-2"
              style={{
                animationPlayState: isPaused ? "paused" : "running",
              }}
            >
              {marqueeList.map((item, idx) => (
                <Link
                  key={`${item.id}-${idx}`}
                  href={`/editor?design=${encodeURIComponent(item.design)}`}
                  className="group relative w-52 shrink-0 overflow-hidden rounded-2xl border border-amber-300/30 bg-[#05291b] p-2.5 shadow-xl transition duration-300 hover:-translate-y-1.5 hover:border-amber-300 sm:w-60"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-emerald-950">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.imageUrl}
                      alt={`${item.name} - ${item.designName}`}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                    {item.isUserCreated && (
                      <span className="absolute left-2 top-2 rounded-full bg-red-600 px-2.5 py-0.5 text-[10px] font-bold text-white shadow">
                        ★ আপনার তৈরি
                      </span>
                    )}

                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-2.5 opacity-0 transition group-hover:opacity-100">
                      <span className="inline-block rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white">
                        এই ডিজাইনে বানান →
                      </span>
                    </div>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between gap-2 px-0.5">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-white">
                        {item.name}
                      </p>
                      <p className="truncate text-[11px] text-amber-200/90">
                        {item.district}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-lg bg-emerald-900/90 px-2 py-1 text-[10px] font-semibold text-emerald-100">
                      {item.designName}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* কীভাবে কাজ করে (৩ সহজ ধাপ) */}
      <section className="mx-auto max-w-5xl px-4 py-10">
        <h2 className="text-center text-xl font-bold text-white sm:text-2xl">
          মাত্র ৩টি সহজ ধাপে আপনার পোস্টার
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-emerald-800/70 bg-[#05291b] p-5 text-center shadow">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-800/70 text-2xl">
              📷
            </div>
            <h3 className="mt-3 text-base font-bold text-amber-200">
              ১. ছবি ও নাম দিন
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-emerald-100/80">
              আপনার গ্যালারি থেকে পছন্দের ছবি আপলোড করুন এবং নাম ও জেলার নাম লিখুন।
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-800/70 bg-[#05291b] p-5 text-center shadow">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-red-700/70 text-2xl">
              🎨
            </div>
            <h3 className="mt-3 text-base font-bold text-amber-200">
              ২. ডিজাইন ও ক্যাপশন বাছুন
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-emerald-100/80">
              স্মৃতিসৌধ, মানচিত্র, গোল্ড পোর্ট্রেটসহ ৬টি টেমপ্লেট ও সেরা ক্যাপশন বেছে নিন।
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-800/70 bg-[#05291b] p-5 text-center shadow">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/20 text-2xl">
              🚩
            </div>
            <h3 className="mt-3 text-base font-bold text-amber-200">
              ৩. ডাউনলোড ও শেয়ার করুন
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-emerald-100/80">
              তীর বাটনে ছবি সেট করে PNG ডাউনলোড করুন বা ছবিসহ স্থায়ী লিংক শেয়ার করুন।
            </p>
          </div>
        </div>
      </section>

      {/* ফুটার */}
      <footer className="border-t border-emerald-900/80 px-4 py-6 text-center text-xs text-emerald-200/70">
        <p>আমার বিজয়, আমার পরিচয় • মহান বিজয় দিবস 🇧🇩</p>
      </footer>
    </div>
  );
}