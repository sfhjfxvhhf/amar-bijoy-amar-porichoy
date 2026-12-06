
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  Heart,
  Image,
  ShieldCheck,
  Sparkles,
  UserRound,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: Image,
    title: "৫০+ পোস্টার ডিজাইন",
    description: "বিভিন্ন ধরনের সুন্দর ডিজাইন থেকে পছন্দেরটি বেছে নিন।",
  },
  {
    icon: UserRound,
    title: "নিজের ছবি যুক্ত করুন",
    description: "নিজের ছবি দিয়ে তৈরি করুন বিজয় দিবসের পোস্টার।",
  },
  {
    icon: Download,
    title: "সহজে ডাউনলোড",
    description: "তৈরি করা পোস্টার নিজের ফোনে সংরক্ষণ করুন।",
  },
  {
    icon: ShieldCheck,
    title: "গোপনীয়তা সুরক্ষিত",
    description: "অ্যাকাউন্ট ছাড়াই ব্যবহার করুন সহজে।",
  },
  {
    icon: Zap,
    title: "দ্রুত পোস্টার তৈরি",
    description: "কয়েকটি সহজ ধাপেই তৈরি হবে আপনার পোস্টার।",
  },
  {
    icon: Heart,
    title: "সম্পূর্ণ বিনামূল্যে",
    description: "কোনো টাকা ছাড়াই ব্যবহার করুন সব সুবিধা।",
  },
];

const designs = [
  {
    title: "লাল-সবুজের বিজয়",
    subtitle: "দেশের রঙে সাজানো",
    style: "from-green-950 via-green-700 to-red-700",
  },
  {
    title: "আমার বাংলাদেশ",
    subtitle: "দেশপ্রেমের বিশেষ ডিজাইন",
    style: "from-red-800 via-red-600 to-green-800",
  },
  {
    title: "বিজয়ের অহংকার",
    subtitle: "গর্বের ১৬ ডিসেম্বর",
    style: "from-emerald-950 via-emerald-700 to-emerald-500",
  },
  {
    title: "শ্রদ্ধা ও ভালোবাসা",
    subtitle: "মহান শহীদদের স্মরণে",
    style: "from-gray-950 via-gray-700 to-red-800",
  },
  {
    title: "বিজয়ের বাংলাদেশ",
    subtitle: "স্বাধীনতার চেতনায়",
    style: "from-green-900 via-teal-700 to-green-500",
  },
  {
    title: "আমার বিজয়",
    subtitle: "আমার পরিচয়",
    style: "from-red-900 via-green-800 to-green-950",
  },
];

const steps = [
  "আপনার পছন্দের ডিজাইন বেছে নিন",
  "নিজের ছবি যুক্ত করুন",
  "নাম ও প্রয়োজনীয় তথ্য লিখুন",
  "পোস্টার তৈরি করে ডাউনলোড করুন",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-700 text-xl">
              🇧🇩
            </div>
            <div>
              <h1 className="text-sm font-extrabold text-green-800 sm:text-base">
                আমার বিজয়
              </h1>
              <p className="text-xs text-gray-500">আমার পরিচয়</p>
            </div>
          </Link>

          <div className="hidden items-center gap-7 text-sm font-semibold md:flex">
            <a href="#home" className="hover:text-green-700">হোম</a>
            <a href="#features" className="hover:text-green-700">বৈশিষ্ট্য</a>
            <a href="#designs" className="hover:text-green-700">ডিজাইন</a>
            <a href="#how" className="hover:text-green-700">যেভাবে তৈরি করবেন</a>
          </div>

          <a
            href="#designs"
            className="rounded-full bg-green-700 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-green-800 sm:text-sm"
          >
            শুরু করুন
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section
        id="home"
        className="relative overflow-hidden bg-gradient-to-br from-green-950 via-green-800 to-green-700 px-4 py-20 text-white sm:py-28"
      >
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-red-500/20 blur-3xl" />
        <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-green-400/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">
              <Sparkles size={16} />
              মহান বিজয় দিবসের বিশেষ আয়োজন
            </span>

            <h2 className="mt-7 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              আমার বিজয়,
              <br />
              <span className="text-red-400">আমার পরিচয়</span>
            </h2>

            <p className="mt-6 max-w-lg text-base leading-8 text-green-50 sm:text-lg">
              নিজের ছবি দিয়ে তৈরি করুন সুন্দর বিজয় দিবসের পোস্টার।
              দেশপ্রেমের রঙে সাজিয়ে তুলুন আপনার বিজয়ের গল্প।
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#designs"
                className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-6 py-4 font-bold text-white shadow-lg transition hover:bg-red-700"
              >
                পোস্টার তৈরি শুরু করুন
                <ArrowRight size={19} />
              </a>
              <a
                href="#how"
                className="rounded-xl border border-white/40 px-6 py-4 font-bold transition hover:bg-white/10"
              >
                কীভাবে তৈরি করবেন?
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-5 text-sm text-green-100">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} /> সম্পূর্ণ ফ্রি
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} /> অ্যাকাউন্ট লাগবে না
              </span>
            </div>
          </div>

          {/* Poster preview */}
          <div className="mx-auto w-full max-w-sm">
            <div className="rotate-2 rounded-3xl border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur-sm">
              <div className="relative flex aspect-[4/5] flex-col items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-green-950 via-green-800 to-red-800 p-6 text-center">
                <div className="absolute left-0 top-0 h-32 w-32 rounded-full bg-red-500/20 blur-2xl" />
                <span className="text-6xl">🇧🇩</span>
                <p className="mt-5 text-sm font-bold tracking-widest text-green-200">
                  মহান বিজয় দিবস
                </p>
                <h3 className="mt-3 text-4xl font-black leading-tight text-white">
                  আমার বিজয়
                  <br />
                  আমার পরিচয়
                </h3>
                <div className="my-5 h-1 w-20 rounded-full bg-red-500" />
                <p className="text-sm text-white/80">
                  গর্বের বাংলাদেশ
                </p>
                <div className="mt-8 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white">
                  আপনার ছবিও যুক্ত করুন
                </div>
              </div>
            </div>
            <p className="mt-5 text-center text-sm text-green-100">
              আপনার পরিচয়ে ফুটে উঠুক বিজয়ের গৌরব
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-4 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="font-bold text-green-700">আমাদের সুবিধা</span>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              কেন ব্যবহার করবেন?
            </h2>
            <p className="mt-4 leading-7 text-gray-500">
              সহজ, সুন্দর এবং বিনামূল্যে পোস্টার তৈরির অভিজ্ঞতা।
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-700">
                    <Icon size={25} />
                  </div>
                  <h3 className="text-lg font-extrabold">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Designs */}
      <section id="designs" className="bg-gray-50 px-4 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-bold text-green-700">পোস্টার গ্যালারি</span>
              <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                পছন্দের ডিজাইন বেছে নিন
              </h2>
              <p className="mt-3 text-gray-500">
                আপনার পছন্দের ডিজাইন দিয়ে শুরু করুন।
              </p>
            </div>
            <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-800">
              ৫০+ ডিজাইন আসছে
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {designs.map((design) => (
              <div
                key={design.title}
                className="group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div
                  className={`flex aspect-[4/5] flex-col items-center justify-center bg-gradient-to-br ${design.style} p-3 text-center text-white`}
                >
                  <span className="text-4xl">🇧🇩</span>
                  <p className="mt-4 text-xs font-bold text-green-100">
                    মহান বিজয় দিবস
                  </p>
                  <h3 className="mt-2 text-xl font-black">
                    {design.title}
                  </h3>
                  <div className="my-3 h-1 w-10 rounded-full bg-red-400" />
                  <p className="text-xs text-white/80">
                    {design.subtitle}
                  </p>
                </div>
                <div className="p-3 text-center">
                  <p className="text-sm font-bold">{design.title}</p>
                  <span className="mt-1 inline-block text-xs text-green-700">
                    ডিজাইন দেখুন
                  </span>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 text-center text-xs text-gray-500">
            এগুলো প্রাথমিক ডিজাইন প্রিভিউ। প্রকৃত পোস্টার টেমপ্লেট ধাপে ধাপে যুক্ত করা হবে।
          </p>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="px-4 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <span className="font-bold text-green-700">সহজ চারটি ধাপ</span>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              যেভাবে পোস্টার তৈরি করবেন
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {steps.map((step, index) => (
              <div
                key={step}
                className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-700 text-lg font-black text-white">
                  {index + 1}
                </div>
                <p className="font-bold leading-7">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-green-800 px-4 py-16 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-black sm:text-4xl">
            বিজয়ের আনন্দ ছড়িয়ে দিন
          </h2>
          <p className="mt-4 leading-7 text-green-100">
            নিজের ছবি দিয়ে তৈরি করুন আপনার বিজয় দিবসের পোস্টার।
          </p>
          <a
            href="#designs"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-red-600 px-7 py-4 font-bold transition hover:bg-red-700"
          >
            পোস্টার তৈরি শুরু করুন
            <ArrowRight size={19} />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 px-4 py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="text-lg font-black text-green-400">
              আমার বিজয়, আমার পরিচয় 🇧🇩
            </h2>
            <p className="mt-2 text-sm text-gray-400">
              বিজয়ের চেতনায়, নিজের পরিচয়ে।
            </p>
          </div>
          <p className="text-xs text-gray-500">
            © ২০২৬ আমার বিজয়, আমার পরিচয়। সর্বস্বত্ব সংরক্ষিত।
          </p>
        </div>
      </footer>
    </main>
  );
}
