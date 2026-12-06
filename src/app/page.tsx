
export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <header className="flex items-center justify-between px-5 py-5 md:px-12">
        <h1 className="text-xl font-bold text-green-800">
          আমার বিজয় 🇧🇩
        </h1>
        <span className="text-sm font-medium">
          ১৬ ডিসেম্বর
        </span>
      </header>

      <section className="bg-gradient-to-br from-green-950 via-green-800 to-green-700 px-6 py-24 text-center text-white">
        <p className="mb-5 text-lg text-green-200">
          মহান বিজয় দিবস ২০২৬
        </p>

        <h2 className="mx-auto max-w-3xl text-4xl font-extrabold leading-tight md:text-6xl">
          আমার বিজয়,
          <br />
          আমার পরিচয়
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-green-100">
          নিজের ছবি দিয়ে তৈরি করুন
          বিজয় দিবসের অনন্য পোস্টার।
          ছড়িয়ে দিন বিজয়ের আনন্দ।
        </p>

        <button className="mt-9 rounded-xl bg-red-600 px-8 py-4 font-bold text-white shadow-lg">
          পোস্টার তৈরি করুন
        </button>
      </section>

      <section className="px-6 py-16 text-center">
        <h2 className="text-3xl font-bold text-green-900">
          বিজয়ের রঙে রাঙিয়ে তুলুন
        </h2>

        <p className="mx-auto mt-4 max-w-xl leading-8 text-slate-600">
          আপনার ছবি, আপনার নাম,
          আপনার পরিচয়—সব মিলিয়ে
          তৈরি হোক নিজের বিজয় দিবসের পোস্টার।
        </p>
      </section>

      <footer className="bg-green-950 px-6 py-8 text-center text-white">
        <p className="font-semibold">
          আমার বিজয়, আমার পরিচয় 🇧🇩
        </p>
        <p className="mt-2 text-sm text-green-200">
          মহান বিজয় দিবস ২০২৬
        </p>
      </footer>
    </main>
  );
}
