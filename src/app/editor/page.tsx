
"use client";

import { useEffect, useRef, useState } from "react";

const designs = [
  { id: "classic", name: "লাল-সবুজের বিজয়" },
  { id: "split", name: "স্মৃতিসৌধ থিম" },
  { id: "portrait", name: "প্রতিকৃতি পোস্টার" },
  { id: "minimal", name: "আবেগঘন মিনিমাল" },
];

export default function EditorPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [photo, setPhoto] = useState("");
  const [name, setName] = useState("");
  const [district, setDistrict] = useState("");
  const [design, setDesign] = useState("classic");
  const [zoom, setZoom] = useState(1);
  const [posX, setPosX] = useState(0);
  const [posY, setPosY] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = 1080;
    const h = 1350;

    ctx.clearRect(0, 0, w, h);

    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "#063d2c");
    bg.addColorStop(0.5, "#ffffff");
    bg.addColorStop(1, "#08783d");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Decorative background
    ctx.fillStyle = "#e21b2d";
    ctx.beginPath();
    ctx.arc(850, 160, 160, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#006a3c";
    ctx.fillRect(0, 1020, w, 330);

    ctx.fillStyle = "#e21b2d";
    ctx.fillRect(0, 1000, w, 25);

    // Memorial-inspired geometric shape
    ctx.fillStyle = "#d8c8a5";
    ctx.beginPath();
    ctx.moveTo(500, 250);
    ctx.lineTo(690, 850);
    ctx.lineTo(310, 850);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 65px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("১৬ ডিসেম্বর", 540, 130);

    ctx.fillStyle = "#d71920";
    ctx.font = "bold 115px sans-serif";
    ctx.fillText("বিজয় দিবস", 540, 260);

    // Photo area changes by design
    const photoBox =
      design === "split"
        ? { x: 45, y: 350, w: 450, h: 550, circle: false }
        : design === "portrait"
        ? { x: 290, y: 330, w: 500, h: 500, circle: true }
        : design === "minimal"
        ? { x: 80, y: 380, w: 400, h: 500, circle: false }
        : { x: 90, y: 350, w: 450, h: 500, circle: true };

    if (photo) {
      const img = new Image();
      img.onload = () => {
        ctx.save();

        const { x, y, w: pw, h: ph, circle } = photoBox;

        if (circle) {
          ctx.beginPath();
          ctx.arc(x + pw / 2, y + ph / 2, Math.min(pw, ph) / 2, 0, Math.PI * 2);
          ctx.clip();
        } else {
          ctx.beginPath();
          ctx.rect(x, y, pw, ph);
          ctx.clip();
        }

        const scale = Math.max(pw / img.width, ph / img.height) * zoom;
        const dw = img.width * scale;
        const dh = img.height * scale;
        const dx = x + (pw - dw) / 2 + (posX / 100) * pw;
        const dy = y + (ph - dh) / 2 + (posY / 100) * ph;

        ctx.drawImage(img, dx, dy, dw, dh);
        ctx.restore();

        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 14;
        ctx.beginPath();
        if (circle) {
          ctx.arc(
            x + pw / 2,
            y + ph / 2,
            Math.min(pw, ph) / 2,
            0,
            Math.PI * 2
          );
        } else {
          ctx.rect(x, y, pw, ph);
        }
        ctx.stroke();

        drawText();
      };
      img.src = photo;
    } else {
      drawText();
    }

    function drawText() {
      ctx.textAlign = "center";
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 65px sans-serif";
      ctx.fillText("আমার বিজয়,", 540, 950);
      ctx.fillText("আমার পরিচয়", 540, 1025);

      ctx.fillStyle = "#ffe08a";
      ctx.font = "bold 45px sans-serif";
      ctx.fillText(name || "আপনার নাম", 540, 1150);
      ctx.fillText(district || "আপনার জেলা", 540, 1215);

      ctx.font = "32px sans-serif";
      ctx.fillText("শ্রদ্ধা • ভালোবাসা • গৌরব", 540, 1290);
    }
  }, [photo, name, district, design, zoom, posX, posY]);

  function uploadPhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return;

    const reader = new FileReader();
    reader.onload = () => {
      setPhoto(reader.result as string);
      setZoom(1);
      setPosX(0);
      setPosY(0);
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
    <main className="min-h-screen bg-slate-100 p-4">
      <div className="mx-auto max-w-xl space-y-4">
        <h1 className="text-center text-2xl font-bold text-green-800">
          আমার বিজয়, আমার পরিচয় 🇧🇩
        </h1>

        <section className="rounded-xl bg-white p-4 shadow space-y-3">
          <label className="block font-semibold">আপনার ছবি দিন</label>
          <input
            type="file"
            accept="image/*"
            onChange={uploadPhoto}
            className="w-full rounded border p-2"
          />

          <label className="block font-semibold">আপনার নাম</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="আপনার নাম লিখুন"
            className="w-full rounded border p-3"
          />

          <label className="block font-semibold">আপনার জেলা</label>
          <input
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            placeholder="আপনার জেলার নাম"
            className="w-full rounded border p-3"
          />
        </section>

        <section className="rounded-xl bg-white p-4 shadow space-y-3">
          <h2 className="font-bold text-lg">ছবি সাজান</h2>

          <label className="block">
            Zoom: {zoom.toFixed(1)}x
            <input
              type="range"
              min="1"
              max="3"
              step="0.1"
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              className="w-full"
            />
          </label>

          <label className="block">
            ডানে-বামে সরান: {posX}
            <input
              type="range"
              min="-100"
              max="100"
              value={posX}
              onChange={(e) => setPosX(Number(e.target.value))}
              className="w-full"
            />
          </label>

          <label className="block">
            উপরে-নিচে সরান: {posY}
            <input
              type="range"
              min="-100"
              max="100"
              value={posY}
              onChange={(e) => setPosY(Number(e.target.value))}
              className="w-full"
            />
          </label>

          <button
            onClick={() => {
              setZoom(1);
              setPosX(0);
              setPosY(0);
            }}
            className="rounded-lg bg-slate-200 px-4 py-2"
          >
            ছবি আগের অবস্থায় নিন
          </button>
        </section>

        <section className="rounded-xl bg-white p-4 shadow space-y-3">
          <h2 className="font-bold text-lg">ডিজাইন বেছে নিন</h2>
          <div className="grid grid-cols-2 gap-2">
            {designs.map((item) => (
              <button
                key={item.id}
                onClick={() => setDesign(item.id)}
                className={`rounded-lg border p-3 ${
                  design === item.id
                    ? "border-green-700 bg-green-100 font-bold"
                    : "bg-white"
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
        </section>

        <section className="rounded-xl bg-white p-3 shadow">
          <h2 className="mb-3 text-center font-bold">পোস্টার প্রিভিউ</h2>
          <canvas
            ref={canvasRef}
            width={1080}
            height={1350}
            className="w-full rounded-lg border"
          />
        </section>

        <button
          onClick={downloadPoster}
          className="w-full rounded-xl bg-green-700 p-4 text-lg font-bold text-white"
        >
          পোস্টার ডাউনলোড করুন
        </button>
      </div>
    </main>
  );
}
