
"use client";

import { useEffect, useRef, useState } from "react";

const designs = [
  { name: "সবুজের বিজয়", bg: "#075c39", red: "#e11d36" },
  { name: "লাল সবুজের গর্ব", bg: "#173d2c", red: "#f52d45" },
  { name: "স্বাধীনতার আলো", bg: "#164e63", red: "#ef4444" },
  { name: "সোনালি বাংলাদেশ", bg: "#713f12", red: "#dc2626" },
  { name: "বিজয়ের আবেগ", bg: "#881337", red: "#fb7185" },
  { name: "নতুন প্রজন্ম", bg: "#312e81", red: "#f43f5e" },
  { name: "আমার বাংলাদেশ", bg: "#064e3b", red: "#dc2626" },
  { name: "বিজয়ের গৌরব", bg: "#27272a", red: "#ef4444" },
  { name: "স্বাধীনতার রং", bg: "#115e59", red: "#f43f5e" },
  { name: "লাল সবুজ", bg: "#166534", red: "#dc2626" },
];

export default function EditorPage() {
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [photo, setPhoto] = useState("");
  const [selected, setSelected] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    canvas.width = 1080;
    canvas.height = 1350;

    const design = designs[selected];

    ctx.fillStyle = design.bg;
    ctx.fillRect(0, 0, 1080, 1350);

    ctx.strokeStyle = "white";
    ctx.lineWidth = 12;
    ctx.strokeRect(35, 35, 1010, 1280);

    ctx.fillStyle = design.red;
    ctx.beginPath();
    ctx.arc(540, 480, 220, 0, Math.PI * 2);
    ctx.fill();

    const draw = () => {
      ctx.textAlign = "center";
      ctx.fillStyle = "white";

      ctx.font = "bold 65px sans-serif";
      ctx.fillText("১৬ ডিসেম্বর", 540, 140);

      ctx.font = "bold 95px sans-serif";
      ctx.fillText("মহান বিজয় দিবস", 540, 270);

      ctx.font = "bold 65px sans-serif";
      ctx.fillText(name || "আপনার নাম", 540, 1050);

      ctx.font = "45px sans-serif";
      ctx.fillStyle = "#dcfce7";
      ctx.fillText(location || "আপনার জেলা", 540, 1130);

      ctx.font = "bold 48px sans-serif";
      ctx.fillStyle = "white";
      ctx.fillText("আমার বিজয়, আমার পরিচয়", 540, 1240);
    };

    if (photo) {
      const img = new Image();

      img.onload = () => {
        ctx.save();
        ctx.beginPath();
        ctx.arc(540, 620, 175, 0, Math.PI * 2);
        ctx.clip();

        const scale = Math.max(350 / img.width, 350 / img.height);
        const sw = 350 / scale;
        const sh = 350 / scale;

        ctx.drawImage(
          img,
          (img.width - sw) / 2,
          (img.height - sh) / 2,
          sw,
          sh,
          365,
          445,
          350,
          350
        );

        ctx.restore();

        ctx.strokeStyle = "white";
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.arc(540, 620, 175, 0, Math.PI * 2);
        ctx.stroke();

        draw();
      };

      img.src = photo;
    } else {
      ctx.fillStyle = "white";
      ctx.beginPath();
      ctx.arc(540, 620, 175, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = design.bg;
      ctx.font = "bold 55px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("আপনার ছবি", 540, 640);

      draw();
    }
  }, [name, location, photo, selected]);

  function upload(file?: File) {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("সঠিক ছবি নির্বাচন করুন।");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result as string);
    reader.readAsDataURL(file);
  }

  function download() {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const link = document.createElement("a");
    link.download = "amar-bijoy.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  return (
    <main className="min-h-screen bg-slate-100 p-4">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-center text-3xl font-black text-green-900">
          🇧🇩 আমার বিজয়, আমার পরিচয়
        </h1>

        <p className="mt-3 text-center text-gray-600">
          নিজের পরিচয়ে তৈরি করুন বিজয়ের পোস্টার
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl bg-white p-5 shadow">
            <h2 className="mb-5 text-xl font-bold">আপনার তথ্য</h2>

            <label className="mb-2 block font-semibold">
              নিজের ছবি
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={(e) => upload(e.target.files?.[0])}
              className="mb-5 w-full rounded-lg border p-3"
            />

            <label className="mb-2 block font-semibold">
              আপনার নাম
            </label>

            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={35}
              placeholder="আপনার নাম লিখুন"
              className="mb-5 w-full rounded-lg border p-3"
            />

            <label className="mb-2 block font-semibold">
              আপনার জেলা
            </label>

            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              maxLength={40}
              placeholder="আপনার জেলার নাম"
              className="mb-5 w-full rounded-lg border p-3"
            />

            <h3 className="mb-3 font-bold">১০টি ডিজাইন থেকে বেছে নিন</h3>

            <div className="grid grid-cols-2 gap-3">
              {designs.map((design, index) => (
                <button
                  key={design.name}
                  onClick={() => setSelected(index)}
                  className="rounded-xl border-2 p-3 text-sm font-bold"
                  style={{
                    background: design.bg,
                    color: "white",
                    borderColor:
                      selected === index ? "#facc15" : "transparent",
                  }}
                >
                  {index + 1}. {design.name}
                  {selected === index ? " ✓" : ""}
                </button>
              ))}
            </div>

            <button
              onClick={download}
              className="mt-6 w-full rounded-xl bg-green-800 p-4 font-bold text-white"
            >
              ⬇ PNG পোস্টার ডাউনলোড
            </button>
          </section>

          <section className="rounded-2xl bg-white p-4 shadow">
            <h2 className="mb-4 text-center text-xl font-bold">
              লাইভ পোস্টার প্রিভিউ
            </h2>

            <canvas
              ref={canvasRef}
              className="h-auto w-full rounded-lg"
            />

            <p className="mt-3 text-center text-xs text-gray-500">
              আপনার তথ্য অনুযায়ী পোস্টার পরিবর্তিত হবে।
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
