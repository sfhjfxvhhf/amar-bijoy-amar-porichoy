
"use client";

import { useEffect, useRef, useState } from "react";

export default function EditorPage() {
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [photo, setPhoto] = useState("");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = 1080;
    const h = 1350;

    canvas.width = w;
    canvas.height = h;

    const gradient = ctx.createLinearGradient(0, 0, w, h);
    gradient.addColorStop(0, "#064e35");
    gradient.addColorStop(1, "#002d20");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, h);

    // Decorative background
    ctx.fillStyle = "#e11d48";
    ctx.beginPath();
    ctx.arc(540, 380, 190, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 8;
    ctx.strokeRect(35, 35, 1010, 1280);

    // Heading
    ctx.textAlign = "center";
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 65px sans-serif";
    ctx.fillText("১৬ ডিসেম্বর", 540, 150);

    ctx.font = "bold 100px sans-serif";
    ctx.fillText("মহান বিজয় দিবস", 540, 255);

    // User photo
    const drawText = () => {
      ctx.textAlign = "center";
      ctx.fillStyle = "#ffffff";

      ctx.font = "bold 68px sans-serif";
      ctx.fillText(name || "আপনার নাম", 540, 1050);

      ctx.font = "45px sans-serif";
      ctx.fillStyle = "#bbf7d0";
      ctx.fillText(location || "আপনার জেলা", 540, 1125);

      ctx.font = "bold 48px sans-serif";
      ctx.fillStyle = "#ffffff";
      ctx.fillText("আমার বিজয়, আমার পরিচয়", 540, 1230);
    };

    if (photo) {
      const img = new Image();

      img.onload = () => {
        const size = 330;
        const x = 375;
        const y = 450;

        ctx.save();
        ctx.beginPath();
        ctx.arc(540, 615, 170, 0, Math.PI * 2);
        ctx.clip();

        const scale = Math.max(size / img.width, size / img.height);
        const sw = size / scale;
        const sh = size / scale;
        const sx = (img.width - sw) / 2;
        const sy = (img.height - sh) / 2;

        ctx.drawImage(img, sx, sy, sw, sh, x, y, size, size);
        ctx.restore();

        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.arc(540, 615, 170, 0, Math.PI * 2);
        ctx.stroke();

        drawText();
      };

      img.src = photo;
    } else {
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(540, 615, 170, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#166534";
      ctx.font = "bold 55px sans-serif";
      ctx.fillText("আপনার ছবি", 540, 635);

      drawText();
    }
  }, [name, location, photo]);

  function handlePhoto(file?: File) {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("অনুগ্রহ করে একটি ছবি নির্বাচন করুন।");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setPhoto(reader.result as string);
    };
    reader.readAsDataURL(file);
  }

  function downloadPoster() {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const link = document.createElement("a");
    link.download = "amar-bijoy-poster.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-center text-3xl font-bold text-green-900">
          🇧🇩 পোস্টার তৈরি করুন
        </h1>

        <p className="mt-3 text-center text-slate-600">
          আপনার ছবি ও পরিচয়ে তৈরি করুন বিজয় দিবসের পোস্টার।
        </p>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <section className="rounded-2xl bg-white p-5 shadow">
            <h2 className="mb-5 text-xl font-bold text-green-900">
              আপনার তথ্য দিন
            </h2>

            <label className="mb-2 block font-semibold">
              আপনার ছবি
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={(e) => handlePhoto(e.target.files?.[0])}
              className="mb-6 block w-full rounded-lg border p-3"
            />

            <label className="mb-2 block font-semibold">
              আপনার নাম
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="আপনার নাম লিখুন"
              maxLength={35}
              className="mb-5 w-full rounded-lg border p-3 outline-green-700"
            />

            <label className="mb-2 block font-semibold">
              আপনার জেলা
            </label>

            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="যেমন: কুষ্টিয়া"
              maxLength={40}
              className="mb-6 w-full rounded-lg border p-3 outline-green-700"
            />

            <button
              onClick={downloadPoster}
              className="w-full rounded-xl bg-green-800 p-4 font-bold text-white hover:bg-green-900"
            >
              ⬇ পোস্টার ডাউনলোড করুন
            </button>
          </section>

          <section className="rounded-2xl bg-white p-4 shadow">
            <h2 className="mb-4 text-center text-xl font-bold text-green-900">
              আপনার পোস্টার
            </h2>

            <canvas
              ref={canvasRef}
              className="h-auto w-full rounded-lg"
            />

            <p className="mt-3 text-center text-sm text-slate-500">
              আপনার তথ্য পরিবর্তন করলে পোস্টারও পরিবর্তন হবে।
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
