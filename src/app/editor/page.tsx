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
  const [loadedImg, setLoadedImg] = useState<HTMLImageElement | null>(null);
  const [fontsTick, setFontsTick] = useState(0);

  const [name, setName] = useState("");
  const [district, setDistrict] = useState("");
  const [design, setDesign] = useState("hero");
  const [zoom, setZoom] = useState(1);
  const [posX, setPosX] = useState(0);
  const [posY, setPosY] = useState(0);

  // প্রফেশনাল বাংলা Google Fonts লোড করা (Hind Siliguri ও Noto Serif Bengali)
  useEffect(() => {
    const linkId = "victory-poster-google-fonts";
    let active = true;

    const loadFonts = () => {
      if (!document.fonts) return;
      Promise.all([
        document.fonts.load('700 48px "Hind Siliguri"'),
        document.fonts.load('600 48px "Hind Siliguri"'),
        document.fonts.load('700 48px "Noto Serif Bengali"'),
      ])
        .then(() => {
          if (active) setFontsTick((t) => t + 1);
        })
        .catch(() => {});
    };

    if (!document.getElementById(linkId)) {
      const link = document.createElement("link");
      link.id = linkId;
      link.rel = "stylesheet";
      link.href =
        "https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@500;600;700&family=Noto+Serif+Bengali:wght@600;700&display=swap";
      link.onload = loadFonts;
      document.head.appendChild(link);
    } else {
      loadFonts();
    }

    return () => {
      active = false;
    };
  }, []);

  // ছবি প্রিলোড করা যাতে Zoom/Move করলে ক্যানভাস ফ্লিকার না করে
  useEffect(() => {
    if (!photo) {
      setLoadedImg(null);
      return;
    }

    let cancelled = false;
    const img = new Image();
    img.onload = () => {
      if (!cancelled) setLoadedImg(img);
    };
    img.onerror = () => {
      if (!cancelled) setLoadedImg(null);
    };
    img.src = photo;

    return () => {
      cancelled = true;
    };
  }, [photo]);

  // মূল ক্যানভাস রেন্ডারিং
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const ctx: CanvasRenderingContext2D = context;
    const W = 1080;
    const H = 1350;

    const displayFont = '"Hind Siliguri", system-ui, sans-serif';
    const serifFont = '"Noto Serif Bengali", "Hind Siliguri", serif';

    // নিরাপদ রাউন্ডেড রেকট্যাঙ্গল পাথ হেল্পার
    function roundedRectPath(
      x: number,
      y: number,
      w: number,
      h: number,
      r: number
    ) {
      const radius = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + radius, y);
      ctx.lineTo(x + w - radius, y);
      ctx.arcTo(x + w, y, x + w, y + radius, radius);
      ctx.lineTo(x + w, y + h - radius);
      ctx.arcTo(x + w, y + h, x + w - radius, y + h, radius);
      ctx.lineTo(x + radius, y + h);
      ctx.arcTo(x, y + h, x, y + h - radius, radius);
      ctx.lineTo(x, y + radius);
      ctx.arcTo(x, y, x + radius, y, radius);
      ctx.closePath();
    }

    function drawText(
      value: string,
      x: number,
      y: number,
      size: number,
      color: string | CanvasGradient,
      options?: {
        weight?: string;
        family?: string;
        shadow?: boolean;
        maxWidth?: number;
        align?: CanvasTextAlign;
      }
    ) {
      const weight = options?.weight ?? "700";
      const family = options?.family ?? displayFont;
      ctx.save();
      ctx.font = `${weight} ${size}px ${family}`;
      ctx.textAlign = options?.align ?? "center";
      ctx.textBaseline = "middle";
      if (options?.shadow) {
        ctx.shadowColor = "rgba(0,0,0,0.45)";
        ctx.shadowBlur = 16;
        ctx.shadowOffsetY = 5;
      }
      ctx.fillStyle = color;
      ctx.fillText(value, x, y, options?.maxWidth ?? 940);
      ctx.restore();
    }

    function createGoldGradient(x1: number, y1: number, x2: number, y2: number) {
      const g = ctx.createLinearGradient(x1, y1, x2, y2);
      g.addColorStop(0, "#b88933");
      g.addColorStop(0.28, "#f9e396");
      g.addColorStop(0.5, "#d4a243");
      g.addColorStop(0.75, "#fff2bd");
      g.addColorStop(1, "#a87923");
      return g;
    }

    function drawSunRays(cx: number, cy: number, maxR: number, color: string) {
      ctx.save();
      ctx.fillStyle = color;
      const count = 18;
      for (let i = 0; i < count; i++) {
        const a1 = (i * Math.PI * 2) / count;
        const a2 = a1 + Math.PI / count / 2.2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(a1) * maxR, cy + Math.sin(a1) * maxR);
        ctx.lineTo(cx + Math.cos(a2) * maxR, cy + Math.sin(a2) * maxR);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    function drawBokehStars(count = 36, color = "rgba(255,255,255,0.35)") {
      ctx.save();
      for (let i = 0; i < count; i++) {
        const x = (i * 197 + 67) % W;
        const y = (i * 113 + 41) % H;
        const r = i % 4 === 0 ? 3.5 : 2;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // উড়ন্ত ঢেউখেলানো জাতীয় পতাকা (পোলসহ বা পোল ছাড়া)
    function drawWavingFlag(
      x: number,
      y: number,
      scale = 1,
      withPole = true
    ) {
      const fw = 156 * scale;
      const fh = 94 * scale;

      ctx.save();

      if (withPole) {
        const poleGrad = ctx.createLinearGradient(x - 6, y, x + 6, y);
        poleGrad.addColorStop(0, "#b88933");
        poleGrad.addColorStop(0.5, "#fff0b3");
        poleGrad.addColorStop(1, "#9c6d20");
        ctx.strokeStyle = poleGrad;
        ctx.lineWidth = 6 * scale;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(x, y - 6 * scale);
        ctx.lineTo(x, y + 175 * scale);
        ctx.stroke();

        // পোলের উপরের গোল মুকুট
        ctx.fillStyle = "#f9e396";
        ctx.beginPath();
        ctx.arc(x, y - 10 * scale, 7 * scale, 0, Math.PI * 2);
        ctx.fill();
      }

      // পতাকার ঢেউখেলানো আউটলাইন
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.bezierCurveTo(
        x + fw * 0.35,
        y - 12 * scale,
        x + fw * 0.65,
        y + 12 * scale,
        x + fw,
        y - 4 * scale
      );
      ctx.lineTo(x + fw, y + fh - 4 * scale);
      ctx.bezierCurveTo(
        x + fw * 0.65,
        y + fh + 12 * scale,
        x + fw * 0.35,
        y + fh - 12 * scale,
        x,
        y + fh
      );
      ctx.closePath();

      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,0.35)";
      ctx.shadowBlur = 14;
      ctx.shadowOffsetY = 6;
      ctx.fillStyle = "#006a4e";
      ctx.fill();
      ctx.restore();

      ctx.clip();

      // লাল বৃত্ত (বাংলাদেশের পতাকার অনুপাত অনুযায়ী সামান্য বামে)
      ctx.fillStyle = "#f42a41";
      ctx.beginPath();
      ctx.arc(x + fw * 0.45, y + fh * 0.5, fh * 0.31, 0, Math.PI * 2);
      ctx.fill();

      // কাপড়ের ভাঁজের আলো-ছায়া ইফেক্ট
      const fold = ctx.createLinearGradient(x, y, x + fw, y);
      fold.addColorStop(0, "rgba(255,255,255,0.14)");
      fold.addColorStop(0.28, "rgba(0,0,0,0.16)");
      fold.addColorStop(0.55, "rgba(255,255,255,0.18)");
      fold.addColorStop(0.82, "rgba(0,0,0,0.18)");
      fold.addColorStop(1, "rgba(255,255,255,0.1)");
      ctx.fillStyle = fold;
      ctx.fillRect(x - 10, y - 20, fw + 20, fh + 40);

      ctx.restore();
    }

    // ছবির ফ্রেম ও ছবি রেন্ডারিং
    function drawUserPhoto(box: {
      x: number;
      y: number;
      w: number;
      h: number;
      circle?: boolean;
      radius?: number;
      borderColor?: string | CanvasGradient;
      borderWidth?: number;
      outerRingColor?: string;
    }) {
      const {
        x,
        y,
        w,
        h,
        circle = false,
        radius = 28,
        borderColor = "#ffffff",
        borderWidth = 12,
        outerRingColor,
      } = box;

      const pathShape = () => {
        if (circle) {
          ctx.beginPath();
          ctx.arc(x + w / 2, y + h / 2, Math.min(w, h) / 2, 0, Math.PI * 2);
        } else {
          roundedRectPath(x, y, w, h, radius);
        }
      };

      // ছায়া ও ব্যাকগ্রাউন্ড বেস
      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,0.48)";
      ctx.shadowBlur = 32;
      ctx.shadowOffsetY = 14;
      pathShape();
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.restore();

      // ক্লিপিং করে ছবি বসানো
      ctx.save();
      pathShape();
      ctx.clip();

      if (loadedImg) {
        const scale =
          Math.max(w / loadedImg.width, h / loadedImg.height) * zoom;
        const dw = loadedImg.width * scale;
        const dh = loadedImg.height * scale;
        const dx = x + (w - dw) / 2 + (posX / 100) * w;
        const dy = y + (h - dh) / 2 + (posY / 100) * h;
        ctx.drawImage(loadedImg, dx, dy, dw, dh);
      } else {
        const phGrad = ctx.createLinearGradient(x, y, x, y + h);
        phGrad.addColorStop(0, "#e6efe9");
        phGrad.addColorStop(1, "#c8dbd0");
        ctx.fillStyle = phGrad;
        ctx.fillRect(x, y, w, h);

        // মানুষের সিলুয়েট আইকন
        ctx.fillStyle = "rgba(21, 85, 54, 0.22)";
        ctx.beginPath();
        ctx.arc(x + w / 2, y + h * 0.38, w * 0.14, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x + w / 2, y + h * 0.78, w * 0.28, Math.PI, 0);
        ctx.fill();

        drawText("আপনার ছবি", x + w / 2, y + h * 0.56, 38, "#155536");
      }
      ctx.restore();

      // ফ্রেমের বর্ডার
      ctx.save();
      ctx.strokeStyle = borderColor;
      ctx.lineWidth = borderWidth;
      pathShape();
      ctx.stroke();

      if (outerRingColor) {
        ctx.strokeStyle = outerRingColor;
        ctx.lineWidth = 3;
        if (circle) {
          ctx.beginPath();
          ctx.arc(
            x + w / 2,
            y + h / 2,
            Math.min(w, h) / 2 + borderWidth / 2 + 4,
            0,
            Math.PI * 2
          );
        } else {
          roundedRectPath(
            x - borderWidth / 2 - 3,
            y - borderWidth / 2 - 3,
            w + borderWidth + 6,
            h + borderWidth + 6,
            radius + 5
          );
        }
        ctx.stroke();
      }
      ctx.restore();
    }

    // ব্রাশ স্ট্রোক (Hero ডিজাইনের জন্য)
    function drawBrush(y: number, color: string, height: number) {
      ctx.save();
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(260, y - height, 520, y + height, 1080, y - 18);
      ctx.lineTo(1080, y + height);
      ctx.bezierCurveTo(720, y + height * 2, 340, y + height, 0, y + height);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // জাতীয় স্মৃতিসৌধ (৭ স্তরের ৩ডি ভেক্টর ইলাস্ট্রেশন)
    function drawSmritiSoudho(cx: number, baseY: number) {
      // ৭ জোড়া স্তম্ভ (বাইরের প্রশস্ত থেকে ভেতরের সুউচ্চ চূড়া)
      const layers = [
        { hw: 340, topY: baseY - 105 },
        { hw: 282, topY: baseY - 145 },
        { hw: 226, topY: baseY - 190 },
        { hw: 175, topY: baseY - 238 },
        { hw: 128, topY: baseY - 285 },
        { hw: 86, topY: baseY - 332 },
        { hw: 46, topY: baseY - 382 },
      ];

      ctx.save();
      layers.forEach((layer, idx) => {
        const leftShade = idx % 2 === 0 ? "#f2e6ca" : "#e5d4ae";
        const rightShade = idx % 2 === 0 ? "#c7b287" : "#b39c70";

        // বাম দিকের আলোকিত তল
        ctx.fillStyle = leftShade;
        ctx.beginPath();
        ctx.moveTo(cx - layer.hw, baseY);
        ctx.lineTo(cx, layer.topY);
        ctx.lineTo(cx, baseY);
        ctx.closePath();
        ctx.fill();

        // ডান দিকের ছায়াযুক্ত তল (৩ডি ইফেক্ট)
        ctx.fillStyle = rightShade;
        ctx.beginPath();
        ctx.moveTo(cx, baseY);
        ctx.lineTo(cx, layer.topY);
        ctx.lineTo(cx + layer.hw, baseY);
        ctx.closePath();
        ctx.fill();

        // স্তম্ভগুলোর মাঝে সূক্ষ্ম বিভাজন রেখা
        ctx.strokeStyle = "rgba(4, 34, 23, 0.55)";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(cx - layer.hw, baseY);
        ctx.lineTo(cx, layer.topY);
        ctx.lineTo(cx + layer.hw, baseY);
        ctx.stroke();
      });

      // বেদী (Terrace plinth)
      ctx.fillStyle = "#dfd0ad";
      ctx.fillRect(cx - 400, baseY, 800, 12);
      ctx.fillStyle = "#b8a378";
      ctx.fillRect(cx - 435, baseY + 12, 870, 10);

      // নিচের জলাধারে হালকা প্রতিফলন
      const waterGrad = ctx.createLinearGradient(0, baseY + 24, 0, baseY + 62);
      waterGrad.addColorStop(0, "rgba(217, 32, 48, 0.28)");
      waterGrad.addColorStop(1, "rgba(2, 26, 18, 0)");
      ctx.fillStyle = waterGrad;
      ctx.fillRect(cx - 430, baseY + 24, 860, 38);

      for (let r = 0; r < 5; r++) {
        const rw = 640 - r * 95;
        const ry = baseY + 28 + r * 7;
        ctx.strokeStyle = `rgba(245, 230, 196, ${0.35 - r * 0.06})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx - rw / 2, ry);
        ctx.lineTo(cx + rw / 2, ry);
        ctx.stroke();
      }
      ctx.restore();
    }

    // =========================================================================
    // ১. ডিজাইন: বিজয়ের আবেগ (Hero - উন্নত সংস্করণ)
    // =========================================================================
    function renderHero() {
      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, "#003927");
      bg.addColorStop(0.52, "#087542");
      bg.addColorStop(1, "#02261b");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // শিরোনামের পেছনে সূক্ষ্ম লাল আভা ও রশ্মি
      const glow = ctx.createRadialGradient(540, 220, 20, 540, 220, 420);
      glow.addColorStop(0, "rgba(229, 42, 50, 0.22)");
      glow.addColorStop(1, "rgba(229, 42, 50, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, 650);

      drawSunRays(540, 240, 750, "rgba(255,255,255,0.03)");
      drawBokehStars(32, "rgba(255, 240, 195, 0.35)");
      drawWavingFlag(845, 58, 0.95, true);

      drawText("১৬ ডিসেম্বর", 540, 112, 62, "#ffffff", { shadow: true });
      drawText("মহান", 540, 204, 84, "#ffe6a0", { shadow: true });
      drawText("বিজয় দিবস", 540, 304, 108, "#ffffff", { shadow: true });

      // লাল আকর্ষণীয় আন্ডারলাইন
      ctx.save();
      ctx.strokeStyle = "#e52a32";
      ctx.lineWidth = 11;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(250, 378);
      ctx.lineTo(830, 378);
      ctx.stroke();
      ctx.restore();

      // ব্রাশ স্ট্রোক
      drawBrush(892, "#e21b2d", 36);
      drawBrush(952, "#087b45", 42);

      // বাম পাশে গোল ছবি
      drawUserPhoto({
        x: 92,
        y: 422,
        w: 455,
        h: 455,
        circle: true,
        borderColor: "#ffffff",
        borderWidth: 13,
        outerRingColor: "rgba(255, 230, 160, 0.65)",
      });

      // ডান পাশে গ্লাসমরফিক শুভেচ্ছা কার্ড
      ctx.save();
      roundedRectPath(575, 468, 425, 345, 28);
      ctx.fillStyle = "rgba(2, 24, 16, 0.42)";
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 230, 160, 0.35)";
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.restore();

      drawText("শ্রদ্ধা", 787, 565, 72, "#ffe6a0", { shadow: true });
      drawText("ভালোবাসা", 787, 662, 66, "#ffffff", { shadow: true });

      ctx.save();
      ctx.fillStyle = "#e52a32";
      roundedRectPath(712, 735, 70, 8, 4);
      ctx.fill();
      ctx.fillStyle = "#19a861";
      roundedRectPath(792, 735, 70, 8, 4);
      ctx.fill();
      ctx.restore();

      // নাম ও জেলা
      drawText(name || "আপনার নাম", 540, 1072, 72, "#ffffff", {
        shadow: true,
      });
      drawText(district || "আপনার জেলা", 540, 1148, 46, "#ffe6a0", {
        weight: "600",
      });

      drawText("আমার বিজয়, আমার পরিচয়", 540, 1244, 34, "#ffffff", {
        weight: "700",
      });
      drawText(
        "বাংলাদেশ • ১৬ ডিসেম্বর",
        540,
        1298,
        26,
        "rgba(255,255,255,0.85)",
        { weight: "500" }
      );
    }

    // =========================================================================
    // ২. ডিজাইন: স্মৃতিসৌধ (Memorial - ৭ স্তরের স্মৃতিসৌধ ও রক্তিম সূর্য)
    // =========================================================================
    function renderMemorial() {
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, "#021810");
      bg.addColorStop(0.45, "#073d28");
      bg.addColorStop(1, "#021a11");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // পেছনে উদীয়মান রক্তিম সূর্য ও আলোকরশ্মি
      const sunGlow = ctx.createRadialGradient(540, 520, 30, 540, 520, 380);
      sunGlow.addColorStop(0, "rgba(235, 38, 52, 0.55)");
      sunGlow.addColorStop(0.5, "rgba(215, 30, 42, 0.16)");
      sunGlow.addColorStop(1, "rgba(2, 24, 16, 0)");
      ctx.fillStyle = sunGlow;
      ctx.fillRect(0, 140, W, 720);

      drawSunRays(540, 520, 680, "rgba(255, 224, 165, 0.04)");
      drawBokehStars(34, "rgba(255, 232, 175, 0.32)");

      // সূর্যের মূল লাল গোলক
      ctx.save();
      const sunDisc = ctx.createRadialGradient(540, 490, 20, 540, 520, 155);
      sunDisc.addColorStop(0, "#ff4d58");
      sunDisc.addColorStop(1, "#c91826");
      ctx.fillStyle = sunDisc;
      ctx.beginPath();
      ctx.arc(540, 520, 145, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // টপ ব্যাজ ও হেডার
      ctx.save();
      roundedRectPath(355, 50, 370, 48, 24);
      ctx.fillStyle = "#c91826";
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 228, 160, 0.7)";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();

      drawText("১৬ ডিসেম্বর • ১৯৭১", 540, 74, 27, "#ffffff", {
        weight: "600",
      });
      drawText("মহান বিজয় দিবস", 540, 152, 84, "#ffffff", { shadow: true });
      drawText("বীর শহীদদের প্রতি বিনম্র শ্রদ্ধা", 540, 214, 32, "#ffe4a0", {
        weight: "600",
      });

      // ৭ স্তরের জাতীয় স্মৃতিসৌধ (একদম পরিষ্কার, কিছু ঢেকে রাখবে না)
      drawSmritiSoudho(540, 608);

      // নিচের বাম পাশে ছবি ও ডান পাশে শ্রদ্ধাঞ্জলি কার্ড
      drawUserPhoto({
        x: 90,
        y: 682,
        w: 375,
        h: 365,
        circle: false,
        radius: 30,
        borderColor: "#ffffff",
        borderWidth: 10,
        outerRingColor: "rgba(229, 198, 130, 0.75)",
      });

      ctx.save();
      roundedRectPath(498, 692, 492, 345, 28);
      ctx.fillStyle = "rgba(3, 22, 15, 0.62)";
      ctx.fill();
      ctx.strokeStyle = "rgba(229, 198, 130, 0.48)";
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.restore();

      drawWavingFlag(668, 728, 0.92, false);
      drawText("শ্রদ্ধায় অবনত", 744, 868, 54, "#ffe4a0", { shadow: true });
      drawText("চেতনায় অম্লান বাংলাদেশ", 744, 928, 32, "#ffffff", {
        weight: "600",
      });

      ctx.save();
      ctx.fillStyle = "#d92030";
      roundedRectPath(664, 978, 74, 7, 3.5);
      ctx.fill();
      ctx.fillStyle = "#16a05d";
      roundedRectPath(750, 978, 74, 7, 3.5);
      ctx.fill();
      ctx.restore();

      // নাম ও জেলা
      drawText(name || "আপনার নাম", 540, 1122, 68, "#ffffff", {
        shadow: true,
      });
      drawText(district || "আপনার জেলা", 540, 1192, 40, "#ffe4a0", {
        weight: "600",
      });

      ctx.save();
      ctx.strokeStyle = "rgba(229, 198, 130, 0.45)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(310, 1242);
      ctx.lineTo(770, 1242);
      ctx.stroke();
      ctx.restore();

      drawText(
        "আমার বিজয়, আমার পরিচয় • বাংলাদেশ",
        540,
        1288,
        29,
        "rgba(255,255,255,0.88)",
        { weight: "600" }
      );
    }

    // =========================================================================
    // ৩. ডিজাইন: প্রিমিয়াম পোর্ট্রেট (Portrait - VIP গোল্ড ফয়েল ও এডিটোরিয়াল)
    // =========================================================================
    function renderPortrait() {
      const bg = ctx.createRadialGradient(540, 440, 60, 540, 675, 860);
      bg.addColorStop(0, "#0d452f");
      bg.addColorStop(0.55, "#052217");
      bg.addColorStop(1, "#020f0a");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      drawSunRays(540, 560, 950, "rgba(245, 215, 145, 0.03)");
      drawBokehStars(40, "rgba(249, 227, 150, 0.35)");

      const goldGrad = createGoldGradient(60, 60, 1020, 1290);

      // ডাবল গোল্ড ফয়েল বর্ডার
      ctx.save();
      ctx.strokeStyle = goldGrad;
      ctx.lineWidth = 11;
      roundedRectPath(34, 34, 1012, 1282, 22);
      ctx.stroke();

      ctx.strokeStyle = "rgba(255, 242, 189, 0.45)";
      ctx.lineWidth = 2.5;
      roundedRectPath(54, 54, 972, 1242, 14);
      ctx.stroke();
      ctx.restore();

      // টপ ফ্ল্যাগ ও গোল্ড লাইন
      drawWavingFlag(478, 86, 0.78, false);

      ctx.save();
      ctx.strokeStyle = "rgba(249, 227, 150, 0.55)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(180, 124);
      ctx.lineTo(445, 124);
      ctx.moveTo(635, 124);
      ctx.lineTo(900, 124);
      ctx.stroke();
      ctx.restore();

      drawText("১৬ ডিসেম্বর • মহান বিজয় দিবস", 540, 198, 36, goldGrad, {
        weight: "700",
      });
      drawText("আমার বাংলাদেশ", 540, 266, 76, "#ffffff", { shadow: true });

      // ছবির পেছনে হালকা সোনালী আভা
      const halo = ctx.createRadialGradient(540, 595, 160, 540, 595, 380);
      halo.addColorStop(0, "rgba(249, 227, 150, 0.25)");
      halo.addColorStop(1, "rgba(249, 227, 150, 0)");
      ctx.fillStyle = halo;
      ctx.fillRect(140, 250, 800, 690);

      // সেন্টার্ড পোর্ট্রেট ছবি (কোনো টেক্সট/বক্স মুখ ঢাকবে না!)
      drawUserPhoto({
        x: 245,
        y: 325,
        w: 590,
        h: 550,
        circle: false,
        radius: 42,
        borderColor: goldGrad,
        borderWidth: 12,
        outerRingColor: "rgba(255, 255, 255, 0.45)",
      });

      // ফ্রেমের একদম নিচের বর্ডারে লাল রিবন ব্যাজ
      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,0.45)";
      ctx.shadowBlur = 16;
      ctx.shadowOffsetY = 6;
      roundedRectPath(350, 845, 380, 58, 29);
      ctx.fillStyle = "#cc1928";
      ctx.fill();
      ctx.strokeStyle = goldGrad;
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();

      drawText("বিজয়ের শুভেচ্ছা", 540, 874, 30, "#ffffff", { weight: "700" });

      // নাম ও জেলা
      drawText(name || "আপনার নাম", 540, 972, 72, goldGrad, { shadow: true });
      drawText(district || "আপনার জেলা", 540, 1046, 42, "#ffffff", {
        weight: "600",
      });

      // ডায়মন্ড অরনামেন্ট ডিভাইডার
      ctx.save();
      ctx.strokeStyle = "rgba(249, 227, 150, 0.5)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(270, 1106);
      ctx.lineTo(518, 1106);
      ctx.moveTo(562, 1106);
      ctx.lineTo(810, 1106);
      ctx.stroke();

      ctx.fillStyle = "#cc1928";
      ctx.translate(540, 1106);
      ctx.rotate(Math.PI / 4);
      ctx.fillRect(-8, -8, 16, 16);
      ctx.restore();

      drawText(
        "স্বাধীনতার গৌরব • আমার বিজয়, আমার পরিচয়",
        540,
        1168,
        33,
        "#f7e1a0",
        { weight: "600" }
      );
      drawText(
        "বাংলাদেশ • ১৬ ডিসেম্বর",
        540,
        1228,
        27,
        "rgba(255,255,255,0.78)",
        { weight: "500" }
      );
    }

    // =========================================================================
    // ৪. ডিজাইন: ঐতিহাসিক ঐতিহ্য (Heritage - ক্লাসিক আর্কাইভাল প্রিন্ট)
    // =========================================================================
    function renderHeritage() {
      // পুরোনো আর্কাইভাল কাগজের আবহ
      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, "#f7ebd0");
      bg.addColorStop(0.5, "#ebd6a7");
      bg.addColorStop(1, "#dfc286");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // কাগজের সূক্ষ্ম টেক্সচার (Grain lines)
      ctx.save();
      ctx.strokeStyle = "rgba(120, 82, 35, 0.045)";
      ctx.lineWidth = 1;
      for (let i = 0; i < 90; i++) {
        const py = (i * 19) % H;
        ctx.beginPath();
        ctx.moveTo(0, py);
        ctx.lineTo(W, py + ((i % 3) - 1) * 8);
        ctx.stroke();
      }
      ctx.restore();

      // হালকা লাল সূর্য ওয়াটারমার্ক (ডান পাশে)
      ctx.save();
      const wm = ctx.createRadialGradient(770, 440, 10, 770, 440, 230);
      wm.addColorStop(0, "rgba(181, 29, 41, 0.14)");
      wm.addColorStop(1, "rgba(181, 29, 41, 0)");
      ctx.fillStyle = wm;
      ctx.beginPath();
      ctx.arc(770, 440, 230, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // ক্লাসিক ডাবল ফ্রেম (বটল গ্রিন ও এন্টিক ব্রোঞ্জ)
      ctx.save();
      ctx.strokeStyle = "#0e4d30";
      ctx.lineWidth = 13;
      ctx.strokeRect(34, 34, 1012, 1282);

      ctx.strokeStyle = "#9c6f34";
      ctx.lineWidth = 3;
      ctx.strokeRect(56, 56, 968, 1238);

      // কর্নার অরনামেন্ট স্কয়ার
      ctx.fillStyle = "#0e4d30";
      const corners = [
        [48, 48],
        [1014, 48],
        [48, 1284],
        [1014, 1284],
      ];
      corners.forEach(([cx, cy]) => {
        ctx.fillRect(cx - 8, cy - 8, 24, 24);
      });
      ctx.restore();

      // মাস্টহেড রুল ও শিরোনাম
      ctx.save();
      ctx.strokeStyle = "#0e4d30";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(100, 92);
      ctx.lineTo(980, 92);
      ctx.moveTo(100, 146);
      ctx.lineTo(980, 146);
      ctx.stroke();
      ctx.restore();

      drawText("১৯৭১  ★  ১৬ ডিসেম্বর  ★  মহান বিজয় দিবস", 540, 120, 27, "#9e1c28", {
        weight: "700",
        family: serifFont,
      });

      drawText("আমাদের গৌরব,", 540, 212, 66, "#0e4d30", {
        family: serifFont,
      });
      drawText("বিজয়ের ইতিহাস", 540, 298, 90, "#a61b26", {
        family: serifFont,
        shadow: false,
      });

      // বাম পাশে আর্কাইভাল পেপার ম্যাট ও ছবি
      ctx.save();
      ctx.shadowColor = "rgba(65, 42, 15, 0.28)";
      ctx.shadowBlur = 24;
      ctx.shadowOffsetY = 10;
      roundedRectPath(92, 372, 436, 488, 16);
      ctx.fillStyle = "#fffaf0";
      ctx.fill();
      ctx.strokeStyle = "#c9ad78";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();

      drawUserPhoto({
        x: 112,
        y: 392,
        w: 396,
        h: 448,
        circle: false,
        radius: 10,
        borderColor: "#9c6f34",
        borderWidth: 3,
      });

      // ছবির ফ্রেমের এক কোণায় ভিন্টেজ স্ট্যাম্প (মুখ থেকে দূরে)
      ctx.save();
      ctx.translate(122, 400);
      ctx.rotate(-0.18);
      ctx.beginPath();
      ctx.arc(0, 0, 44, 0, Math.PI * 2);
      ctx.fillStyle = "#a61b26";
      ctx.fill();
      ctx.strokeStyle = "#fff8e7";
      ctx.lineWidth = 2.5;
      ctx.stroke();
      drawText("১৬", 0, -10, 24, "#fff8e7", { family: serifFont });
      drawText("ডিসেম্বর", 0, 14, 15, "#ffe5a3", { weight: "600" });
      ctx.restore();

      // ডান পাশে এডিটোরিয়াল উদ্ধৃতি ও পোস্টমার্ক সিল
      drawWavingFlag(690, 396, 1.08, false);

      drawText("এক সাগর রক্তের বিনিময়ে", 775, 558, 33, "#0e4d30", {
        family: serifFont,
        weight: "600",
      });
      drawText("অর্জিত আমাদের স্বাধীনতা", 775, 608, 33, "#0e4d30", {
        family: serifFont,
        weight: "600",
      });
      drawText("শ্রদ্ধা ও ভালোবাসায়", 775, 678, 42, "#a61b26", {
        family: serifFont,
        weight: "700",
      });

      // ঐতিহাসিক গোল পোস্টমার্ক সিল
      ctx.save();
      ctx.strokeStyle = "rgba(166, 27, 38, 0.45)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(775, 788, 60, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(775, 788, 50, 0, Math.PI * 2);
      ctx.stroke();
      drawText("বাংলাদেশ", 775, 772, 20, "rgba(166, 27, 38, 0.72)", {
        family: serifFont,
      });
      drawText("★ ১৯৭১ ★", 775, 800, 18, "rgba(14, 77, 48, 0.78)", {
        weight: "700",
      });
      ctx.restore();

      // নিচের নেমপ্লেট ব্যানার (বটল গ্রিন + লাল রিবন ট্রিম)
      ctx.save();
      ctx.shadowColor = "rgba(20, 40, 25, 0.25)";
      ctx.shadowBlur = 18;
      ctx.shadowOffsetY = 8;
      roundedRectPath(92, 912, 896, 188, 20);
      ctx.fillStyle = "#0e4d30";
      ctx.fill();
      ctx.restore();

      ctx.save();
      roundedRectPath(92, 912, 896, 188, 20);
      ctx.clip();
      ctx.fillStyle = "#a61b26";
      ctx.fillRect(92, 912, 24, 188);
      ctx.fillRect(964, 912, 24, 188);
      ctx.restore();

      ctx.save();
      roundedRectPath(122, 922, 836, 168, 12);
      ctx.strokeStyle = "rgba(235, 200, 130, 0.65)";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();

      drawText(name || "আপনার নাম", 540, 982, 64, "#fff7df", {
        family: serifFont,
        shadow: true,
      });
      drawText(district || "আপনার জেলা", 540, 1052, 38, "#f3cf7c", {
        weight: "600",
      });

      drawText("আমার বিজয়, আমার পরিচয়", 540, 1172, 38, "#0e4d30", {
        family: serifFont,
      });
      drawText("বাংলাদেশ • ১৬ ডিসেম্বর", 540, 1230, 27, "#8c1d26", {
        weight: "600",
      });
    }

    // ডিজাইন অনুযায়ী রেন্ডার
    ctx.clearRect(0, 0, W, H);
    if (design === "hero") renderHero();
    if (design === "memorial") renderMemorial();
    if (design === "portrait") renderPortrait();
    if (design === "heritage") renderHeritage();
  }, [loadedImg, fontsTick, name, district, design, zoom, posX, posY]);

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
    link.download = `amar-bijoy-${design}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  return (
    <main className="min-h-screen bg-slate-100 px-3 py-6">
      <div className="mx-auto max-w-2xl space-y-5">
        <header className="rounded-2xl bg-green-900 p-6 text-center text-white shadow-lg">
          <div className="text-4xl">🇧🇩</div>
          <h1 className="mt-2 text-2xl font-bold">আমার বিজয়, আমার পরিচয়</h1>
          <p className="mt-2 text-sm text-green-100">
            নিজের ছবি দিয়ে তৈরি করুন বিজয় দিবসের প্রিমিয়াম পোস্টার
          </p>
        </header>

        <section className="space-y-4 rounded-2xl bg-white p-4 shadow">
          <h2 className="text-xl font-bold text-green-900">১. আপনার তথ্য</h2>

          <label className="block font-semibold">নিজের ছবি আপলোড করুন</label>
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
          <h2 className="text-xl font-bold text-green-900">২. ছবি সাজান</h2>

          <div>
            <label className="font-semibold">Zoom: {zoom.toFixed(1)}x</label>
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
            <label className="font-semibold">ডানে-বামে: {posX}</label>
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
            <label className="font-semibold">উপরে-নিচে: {posY}</label>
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
            className="rounded-lg bg-slate-200 px-4 py-2 font-semibold hover:bg-slate-300"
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
                className={`rounded-xl border-2 p-3 text-sm font-semibold transition ${
                  design === item.id
                    ? "border-green-700 bg-green-100 text-green-900 shadow-sm"
                    : "border-slate-200 bg-white hover:border-green-300"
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
          className="w-full rounded-xl bg-green-700 p-4 text-lg font-bold text-white shadow-lg transition hover:bg-green-800 active:scale-95"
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