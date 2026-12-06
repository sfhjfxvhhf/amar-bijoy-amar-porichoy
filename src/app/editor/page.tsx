
"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";

type Design = {
  id: string;
  name: string;
};

const designs: Design[] = [
  { id: "hero", name: "🇧🇩 বিজয়ের আবেগ" },
  { id: "memorial", name: "🏛️ স্মৃতিসৌধ" },
  { id: "portrait", name: "🖼️ প্রিমিয়াম পোর্ট্রেট" },
  { id: "heritage", name: "📜 ঐতিহাসিক ঐতিহ্য" },
];

export default function EditorPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [photo, setPhoto] = useState("");
  const [name, setName] = useState("");
  const [district, setDistrict] = useState("");
  const [design, setDesign] = useState("hero");
  const [zoom, setZoom] = useState(1);
  const [posX, setPosX] = useState(0);
  const [posY, setPosY] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const ctx: CanvasRenderingContext2D = context;
    const W = 1080;
    const H = 1350;

    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      const gradient = ctx.createLinearGradient(0, 0, W, H);

      if (design === "heritage") {
        gradient.addColorStop(0, "#e8d7ad");
        gradient.addColorStop(1, "#fff7df");
      } else if (design === "portrait") {
        gradient.addColorStop(0, "#061e18");
        gradient.addColorStop(1, "#123d2a");
      } else {
        gradient.addColorStop(0, "#003c29");
        gradient.addColorStop(0.55, "#087b45");
        gradient.addColorStop(1, "#032b20");
      }

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, W, H);

      // Drawing helpers
      function roundedRect(
        x: number,
        y: number,
        w: number,
        h: number,
        r: number
      ) {
        ctx.beginPath();
        ctx.roundRect(x, y, w, h, r);
      }

      function text(
        value: string,
        x: number,
        y: number,
        size: number,
        color: string,
        weight = "bold"
      ) {
        ctx.font = `${weight} ${size}px sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = color;
        ctx.fillText(value, x, y, 950);
      }

      function brush(
        y: number,
        color: string,
        height: number
      ) {
        ctx.save();
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.bezierCurveTo(250, y - height, 500, y + height, 1080, y - 20);
        ctx.lineTo(1080, y + height);
        ctx.bezierCurveTo(700, y + height * 2, 350, y + height, 0, y + height);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      function flag(x: number, y: number, scale = 1) {
        ctx.save();
        ctx.strokeStyle = "#e8d7b0";
        ctx.lineWidth = 5 * scale;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, y + 160 * scale);
        ctx.stroke();

        ctx.fillStyle = "#006a3c";
        ctx.fillRect(x, y, 150 * scale, 90 * scale);

        ctx.fillStyle = "#f42a41";
        ctx.beginPath();
        ctx.arc(
          x + 75 * scale,
          y + 45 * scale,
          25 * scale,
          0,
          Math.PI * 2
        );
        ctx.fill();
        ctx.restore();
      }

      function stars() {
        ctx.fillStyle = "rgba(255,255,255,0.4)";
        for (let i = 0; i < 30; i++) {
          const x = (i * 173 + 53) % W;
          const y = (i * 97 + 33) % H;
          ctx.beginPath();
          ctx.arc(x, y, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Background decorations
      stars();

      if (design === "hero") {
        brush(890, "#e21b2d", 35);
        brush(950, "#087b45", 40);
        flag(850, 55, 1);

        text("১৬ ডিসেম্বর", 540, 115, 65, "#ffffff");
        text("মহান", 540, 220, 85, "#ffe6a0");
        text("বিজয় দিবস", 540, 315, 110, "#ffffff");

        ctx.strokeStyle = "#e52a32";
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.moveTo(250, 385);
        ctx.lineTo(830, 385);
        ctx.stroke();
      }

      if (design === "memorial") {
        // Monument-inspired geometric architecture
        ctx.fillStyle = "#e9d5b0";
        ctx.beginPath();
        ctx.moveTo(540, 250);
        ctx.lineTo(770, 800);
        ctx.lineTo(310, 800);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#0a5135";
        ctx.beginPath();
        ctx.moveTo(540, 310);
        ctx.lineTo(700, 780);
        ctx.lineTo(380, 780);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#e8d5af";
        ctx.fillRect(100, 810, 880, 10);

        flag(830, 55, 0.85);

        text("শ্রদ্ধায় স্মরণ", 540, 120, 65, "#ffe2a2");
        text("মহান বিজয় দিবস", 540, 220, 90, "#ffffff");
      }

      if (design === "portrait") {
        ctx.strokeStyle = "#d5b36d";
        ctx.lineWidth = 12;
        ctx.strokeRect(35, 35, 1010, 1280);

        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 3;
        ctx.strokeRect(55, 55, 970, 1240);

        flag(80, 80, 0.7);

        text("আমার বাংলাদেশ", 540, 130, 72, "#f4d99a");
        text("মহান বিজয় দিবস", 540, 235, 80, "#ffffff");

        ctx.fillStyle = "#d5b36d";
        ctx.fillRect(300, 290, 480, 6);
      }

      if (design === "heritage") {
        ctx.strokeStyle = "#8d6336";
        ctx.lineWidth = 15;
        ctx.strokeRect(35, 35, 1010, 1280);

        ctx.strokeStyle = "#b58a4d";
        ctx.lineWidth = 3;
        ctx.strokeRect(55, 55, 970, 1240);

        flag(830, 80, 0.7);

        text("আমাদের গৌরব", 540, 135, 75, "#155536");
        text("১৬ ডিসেম্বর", 540, 240, 65, "#9e2525");
        text("বিজয়ের ইতিহাস", 540, 330, 90, "#155536");
      }

      // Photo frame configurations
      let box = {
        x: 100,
        y: 420,
        w: 450,
        h: 480,
        circle: true,
      };

      if (design === "memorial") {
        box = { x: 95, y: 400, w: 420, h: 470, circle: false };
      }

      if (design === "portrait") {
        box = { x: 240, y: 355, w: 600, h: 570, circle: false };
      }

      if (design === "heritage") {
        box = { x: 100, y: 420, w: 430, h: 480, circle: false };
      }

      function drawPhoto(img?: HTMLImageElement) {
        const { x, y, w, h, circle } = box;

        ctx.save();

        // Photo shadow
        ctx.shadowColor = "rgba(0,0,0,0.4)";
        ctx.shadowBlur = 25;
        ctx.shadowOffsetY = 12;

        ctx.beginPath();

        if (circle) {
          ctx.arc(x + w / 2, y + h / 2, Math.min(w, h) / 2, 0, Math.PI * 2);
        } else {
          roundedRect(x, y, w, h, 24);
        }

        ctx.fillStyle = "#ffffff";
        ctx.fill();

        ctx.restore();

        ctx.save();
        ctx.beginPath();

        if (circle) {
          ctx.arc(x + w / 2, y + h / 2, Math.min(w, h) / 2, 0, Math.PI * 2);
        } else {
          roundedRect(x, y, w, h, 24);
        }

        ctx.clip();

        if (img) {
          const scale = Math.max(w / img.width, h / img.height) * zoom;
          const dw = img.width * scale;
          const dh = img.height * scale;

          const dx = x + (w - dw) / 2 + (posX / 100) * w;
          const dy = y + (h - dh) / 2 + (posY / 100) * h;

          ctx.drawImage(img, dx, dy, dw, dh);
        } else {
          ctx.fillStyle = "#dce9e0";
          ctx.fillRect(x, y, w, h);
          text("আপনার ছবি", x + w / 2, y + h / 2, 45, "#155536");
        }

        ctx.restore();

        // Frame
        ctx.save();
        ctx.strokeStyle = design === "heritage" || design === "portrait"
          ? "#d5b36d"
          : "#ffffff";
        ctx.lineWidth = 13;
        ctx.beginPath();

        if (circle) {
          ctx.arc(x + w / 2, y + h / 2, Math.min(w, h) / 2, 0, Math.PI * 2);
        } else {
          roundedRect(x, y, w, h, 24);
        }

        ctx.stroke();
        ctx.restore();
      }

      // User photo is loaded before final rendering
      if (photo) {
        const img = new Image();

        img.onload = () => {
          drawPhoto(img);
          drawFooter();
        };

        img.onerror = () => {
          drawPhoto();
          drawFooter();
        };

        img.src = photo;
      } else {
        drawPhoto();
        drawFooter();
      }

      function drawFooter() {
        if (design === "heritage") {
          ctx.fillStyle = "#155536";
          roundedRect(560, 470, 430, 350, 25);
          ctx.fill();

          text("শ্রদ্ধা ও ভালোবাসায়", 775, 550, 40, "#fff2c9");
          text("আমাদের বিজয়", 775, 650, 65, "#ffffff");
        } else {
          ctx.fillStyle = "rgba(0,0,0,0.28)";
          roundedRect(555, 465, 460, 350, 25);
          ctx.fill();

          text("শ্রদ্ধা", 785, 560, 70, "#ffe6a0");
          text("ভালোবাসা", 785, 665, 65, "#ffffff");
        }

        if (design === "portrait") {
          text(name || "আপনার নাম", 540, 1030, 75, "#f4d99a");
          text(district || "আপনার জেলা", 540, 1110, 48, "#ffffff");
        } else {
          text(name || "আপনার নাম", 540, 1060, 75, "#ffffff");
          text(district || "আপনার জেলা", 540, 1140, 48, "#ffe6a0");
        }

        ctx.fillStyle = design === "heritage" ? "#155536" : "#ffffff";
        ctx.font = "bold 36px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("আমার বিজয়, আমার পরিচয়", 540, 1240);

        ctx.font = "28px sans-serif";
        ctx.fillText("বাংলাদেশ • ১৬ ডিসেম্বর", 540, 1300);
      }
    };

    draw();
  }, [photo, name, district, design, zoom, posX, posY]);

  function uploadPhoto(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("অনুগ্রহ করে একটি ছবি নির্বাচন করুন।");
      return;
    }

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
    link.download = "amar-bijoy-amar-porichoy.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  return (
    <main className="min-h-screen bg-slate-100 px-3 py-6">
      <div className="mx-auto max-w-2xl space-y-5">

        <header className="rounded-2xl bg-green-900 p-6 text-center text-white shadow-lg">
          <div className="text-4xl">🇧🇩</div>
          <h1 className="mt-2 text-2xl font-bold">
            আমার বিজয়, আমার পরিচয়
          </h1>
          <p className="mt-2 text-sm text-green-100">
            নিজের ছবি দিয়ে তৈরি করুন বিজয় দিবসের পোস্টার
          </p>
        </header>

        <section className="space-y-4 rounded-2xl bg-white p-4 shadow">
          <h2 className="text-xl font-bold text-green-900">
            ১. আপনার তথ্য
          </h2>

          <label className="block font-semibold">
            নিজের ছবি আপলোড করুন
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={uploadPhoto}
            className="w-full rounded-xl border p-3"
          />

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="আপনার নাম লিখুন"
            className="w-full rounded-xl border p-3"
          />

          <input
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            placeholder="আপনার জেলার নাম লিখুন"
            className="w-full rounded-xl border p-3"
          />
        </section>

        <section className="space-y-4 rounded-2xl bg-white p-4 shadow">
          <h2 className="text-xl font-bold text-green-900">
            ২. ছবি সাজান
          </h2>

          <div>
            <label className="font-semibold">
              Zoom: {zoom.toFixed(1)}x
            </label>
            <input
              type="range"
              min="1"
              max="3"
              step="0.1"
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              className="w-full accent-green-700"
            />
          </div>

          <div>
            <label className="font-semibold">
              ডানে-বামে: {posX}
            </label>
            <input
              type="range"
              min="-100"
              max="100"
              value={posX}
              onChange={(e) => setPosX(Number(e.target.value))}
              className="w-full accent-green-700"
            />
          </div>

          <div>
            <label className="font-semibold">
              উপরে-নিচে: {posY}
            </label>
            <input
              type="range"
              min="-100"
              max="100"
              value={posY}
              onChange={(e) => setPosY(Number(e.target.value))}
              className="w-full accent-green-700"
            />
          </div>

          <button
            onClick={() => {
              setZoom(1);
              setPosX(0);
              setPosY(0);
            }}
            className="rounded-lg bg-slate-200 px-4 py-2 font-semibold"
          >
            ↺ ছবি রিসেট
          </button>
        </section>

        <section className="space-y-3 rounded-2xl bg-white p-4 shadow">
          <h2 className="text-xl font-bold text-green-900">
            ৩. ডিজাইন নির্বাচন
          </h2>

          <div className="grid grid-cols-2 gap-3">
            {designs.map((item) => (
              <button
                key={item.id}
                onClick={() => setDesign(item.id)}
                className={`rounded-xl border-2 p-3 text-sm font-semibold ${
                  design === item.id
                    ? "border-green-700 bg-green-100 text-green-900"
                    : "border-slate-200 bg-white"
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
        </section>

        <section className="rounded-2xl bg-white p-3 shadow">
          <h2 className="mb-3 text-center text-xl font-bold text-green-900">
            ৪. আপনার পোস্টার
          </h2>

          <canvas
            ref={canvasRef}
            width={1080}
            height={1350}
            className="w-full rounded-xl border shadow"
          />
        </section>

        <button
          onClick={downloadPoster}
          className="w-full rounded-xl bg-green-700 p-4 text-lg font-bold text-white shadow-lg active:scale-95"
        >
          ⬇ পোস্টার ডাউনলোড করুন
        </button>

        <p className="pb-5 text-center text-sm text-slate-500">
          তৈরি করুন • সাজান • নিজের বিজয় উদযাপন করুন 🇧🇩
        </p>

      </div>
    </main>
  );
}
