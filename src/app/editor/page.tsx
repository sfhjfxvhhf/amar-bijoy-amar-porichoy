"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { supabase } from "../../lib/supabase";

const IMGBB_API_KEY = "7331838f5c1dfe8f7f34cfb8db9ae4ef";

type Design = {
  id: string;
  name: string;
  tag: string;
};

type CaptionCategory = {
  id: string;
  label: string;
  items: string[];
};

type ImgbbShareResult = {
  directUrl: string;
  viewerUrl: string;
  appShareUrl: string;
};

const designs: Design[] = [
  { id: "hero", name: "🇧🇩 বিজয়ের আবেগ", tag: "ক্লাসিক" },
  { id: "memorial", name: "🏛️ স্মৃতিসৌধ", tag: "৭ স্তম্ভ" },
  { id: "map", name: "🗺️ বিজয়ের মানচিত্র", tag: "নতুন" },
  { id: "spotlight", name: "✨ লাল-সবুজ গর্ব", tag: "নতুন" },
  { id: "portrait", name: "🖼️ প্রিমিয়াম পোর্ট্রেট", tag: "গোল্ড ফয়েল" },
  { id: "heritage", name: "📜 ঐতিহাসিক ঐতিহ্য", tag: "ভিন্টেজ" },
];

const captionCategories: CaptionCategory[] = [
  {
    id: "short",
    label: "ছোট ও জনপ্রিয়",
    items: [
      "১৬ ডিসেম্বর মানে লাল-সবুজের গর্বে বুক ভরে নিশ্বাস নেওয়ার দিন।",
      "লাখো প্রাণের বিনিময়ে অর্জিত আমাদের এই স্বাধীন বাংলাদেশ।",
      "বিজয়ের এই দিনে বিনম্র শ্রদ্ধা সকল বীর শহীদদের প্রতি।",
      "স্বাধীন দেশের আকাশে নিশ্বাস নিতে পারাটাই সবচেয়ে বড় গর্ব।",
      "লাল-সবুজের পতাকা উড়ছে, আর আমার বুকের ভেতরেও।",
    ],
  },
  {
    id: "news",
    label: "সংবাদপত্র ও বাণী",
    items: [
      "ত্যাগ, সাহস আর মুক্তির চেতনায় ভাস্বর আমাদের ১৬ ডিসেম্বর।",
      "শৃঙ্খল ভাঙার দিন আজ; আজন্ম লালিত স্বাধীনতার বাস্তবায়ন।",
      "৩০ লাখ শহীদ ও অসংখ্য বীর মুক্তিযোদ্ধার ত্যাগে গড়া আমাদের স্বদেশ।",
      "মুক্তিযুদ্ধের চেতনায় সাম্য ও সমৃদ্ধ বাংলাদেশ গড়ার দৃঢ় শপথ।",
      "বাঙালির অস্তিত্ব, মর্যাদা ও চিরন্তন অহংকারের নাম ১৬ ডিসেম্বর।",
    ],
  },
  {
    id: "poetic",
    label: "কাব্যিক ও স্ট্যাটাস",
    items: [
      "এক সাগর রক্তের বিনিময়ে অর্জিত বাংলার স্বাধীনতা চিরঅম্লান।",
      "বিজয়ের সকালটা আজ যেন আরও বেশি স্নিগ্ধ, আরও বেশি সবুজ।",
      "যে রক্ত এনেছে মুক্তি, সেই চেতনায় আলোকিত হোক আমাদের আগামী।",
      "বাংলা আমার জন্মভূমি, লাল-সবুজ আমার চিরন্তন পরিচয়।",
      "ইতিহাসের পাতায় রক্তে লেখা এক অমর গৌরবগাথা—মহান বিজয় দিবস।",
    ],
  },
];

const loadingMessages = [
  "লাখো প্রাণের বিনিময়ে অর্জিত লাল-সবুজের বাংলাদেশ...",
  "আপনার বিজয়ের পোস্টারটি ক্লাউডে সংরক্ষণ হচ্ছে...",
  "শেয়ার করার জন্য স্থায়ী শর্ট লিংক তৈরি হচ্ছে...",
  "আর মাত্র কয়েক মুহূর্ত! বিজয়ের শুভেচ্ছা...",
];

const BD_MAP_POINTS: [number, number][] = [
  [0.26, 0.02],
  [0.36, 0.06],
  [0.48, 0.14],
  [0.55, 0.22],
  [0.64, 0.23],
  [0.77, 0.25],
  [0.9, 0.24],
  [0.98, 0.31],
  [0.91, 0.42],
  [0.8, 0.43],
  [0.73, 0.48],
  [0.76, 0.57],
  [0.74, 0.65],
  [0.84, 0.63],
  [0.95, 0.67],
  [0.94, 0.8],
  [0.91, 0.9],
  [0.94, 0.99],
  [0.86, 0.93],
  [0.81, 0.8],
  [0.76, 0.72],
  [0.67, 0.72],
  [0.64, 0.81],
  [0.54, 0.84],
  [0.44, 0.85],
  [0.33, 0.86],
  [0.27, 0.75],
  [0.28, 0.64],
  [0.21, 0.56],
  [0.24, 0.47],
  [0.11, 0.39],
  [0.05, 0.34],
  [0.14, 0.28],
  [0.18, 0.19],
  [0.17, 0.1],
];

const steps = [
  { id: 1, label: "১. তথ্য" },
  { id: 2, label: "২. ডিজাইন" },
  { id: 3, label: "৩. ক্যাপশন" },
  { id: 4, label: "৪. সাজান ও শেয়ার" },
];

type RenderParams = {
  ctx: CanvasRenderingContext2D;
  design: string;
  name: string;
  district: string;
  caption: string;
  loadedImg: HTMLImageElement | null;
  zoom: number;
  posX: number;
  posY: number;
};

function renderPoster({
  ctx,
  design,
  name,
  district,
  caption,
  loadedImg,
  zoom,
  posX,
  posY,
}: RenderParams) {
  const W = 1080;
  const H = 1350;
  const displayFont = '"Hind Siliguri", system-ui, sans-serif';
  const serifFont = '"Noto Serif Bengali", "Hind Siliguri", serif';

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

  function drawWrappedText(
    value: string,
    x: number,
    centerY: number,
    size: number,
    color: string | CanvasGradient,
    maxWidth: number,
    lineHeight: number,
    options?: {
      weight?: string;
      family?: string;
      shadow?: boolean;
      maxLines?: number;
    }
  ) {
    const weight = options?.weight ?? "600";
    const family = options?.family ?? displayFont;
    const maxLines = options?.maxLines ?? 2;

    ctx.save();
    ctx.font = `${weight} ${size}px ${family}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const words = value.trim().split(/\s+/);
    const lines: string[] = [];
    let current = "";

    for (const word of words) {
      const test = current ? `${current} ${word}` : word;
      if (ctx.measureText(test).width <= maxWidth || !current) {
        current = test;
      } else {
        lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);

    const finalLines = lines.slice(0, maxLines);
    if (lines.length > maxLines) {
      finalLines[maxLines - 1] = `${finalLines[maxLines - 1]}...`;
    }

    const totalHeight = (finalLines.length - 1) * lineHeight;
    const startY = centerY - totalHeight / 2;

    if (options?.shadow) {
      ctx.shadowColor = "rgba(0,0,0,0.45)";
      ctx.shadowBlur = 14;
      ctx.shadowOffsetY = 4;
    }
    ctx.fillStyle = color;

    finalLines.forEach((line, idx) => {
      ctx.fillText(line, x, startY + idx * lineHeight, maxWidth);
    });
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

  function drawWavingFlag(x: number, y: number, scale = 1, withPole = true) {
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

      ctx.fillStyle = "#f9e396";
      ctx.beginPath();
      ctx.arc(x, y - 10 * scale, 7 * scale, 0, Math.PI * 2);
      ctx.fill();
    }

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

    ctx.fillStyle = "#f42a41";
    ctx.beginPath();
    ctx.arc(x + fw * 0.45, y + fh * 0.5, fh * 0.31, 0, Math.PI * 2);
    ctx.fill();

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

    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.48)";
    ctx.shadowBlur = 32;
    ctx.shadowOffsetY = 14;
    pathShape();
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.restore();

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

  function drawSmritiSoudho(cx: number, baseY: number) {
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

      ctx.fillStyle = leftShade;
      ctx.beginPath();
      ctx.moveTo(cx - layer.hw, baseY);
      ctx.lineTo(cx, layer.topY);
      ctx.lineTo(cx, baseY);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = rightShade;
      ctx.beginPath();
      ctx.moveTo(cx, baseY);
      ctx.lineTo(cx, layer.topY);
      ctx.lineTo(cx + layer.hw, baseY);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "rgba(4, 34, 23, 0.55)";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(cx - layer.hw, baseY);
      ctx.lineTo(cx, layer.topY);
      ctx.lineTo(cx + layer.hw, baseY);
      ctx.stroke();
    });

    ctx.fillStyle = "#dfd0ad";
    ctx.fillRect(cx - 400, baseY, 800, 12);
    ctx.fillStyle = "#b8a378";
    ctx.fillRect(cx - 435, baseY + 12, 870, 10);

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

  function drawBangladeshMap(x: number, y: number, w: number, h: number) {
    ctx.save();
    ctx.beginPath();
    BD_MAP_POINTS.forEach(([nx, ny], idx) => {
      const px = x + nx * w;
      const py = y + ny * h;
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.closePath();

    ctx.save();
    ctx.shadowColor = "rgba(0, 0, 0, 0.55)";
    ctx.shadowBlur = 28;
    ctx.shadowOffsetY = 12;
    const mapFill = ctx.createLinearGradient(x, y, x + w, y + h);
    mapFill.addColorStop(0, "rgba(9, 130, 79, 0.94)");
    mapFill.addColorStop(1, "rgba(2, 69, 41, 0.94)");
    ctx.fillStyle = mapFill;
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.clip();
    const innerSun = ctx.createRadialGradient(
      x + w * 0.52,
      y + h * 0.48,
      10,
      x + w * 0.52,
      y + h * 0.48,
      w * 0.42
    );
    innerSun.addColorStop(0, "rgba(232, 34, 48, 0.72)");
    innerSun.addColorStop(0.55, "rgba(232, 34, 48, 0.25)");
    innerSun.addColorStop(1, "rgba(232, 34, 48, 0)");
    ctx.fillStyle = innerSun;
    ctx.fillRect(x, y, w, h);
    ctx.restore();

    ctx.strokeStyle = createGoldGradient(x, y, x + w, y + h);
    ctx.lineWidth = 5;
    ctx.lineJoin = "round";
    ctx.stroke();

    const dhakaX = x + w * 0.56;
    const dhakaY = y + h * 0.48;
    ctx.fillStyle = "#ffe6a0";
    ctx.beginPath();
    ctx.arc(dhakaX, dhakaY, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 230, 160, 0.45)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(dhakaX, dhakaY, 16, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
  }

  const customCaption = caption.trim();
  ctx.clearRect(0, 0, W, H);

  if (design === "hero") {
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#003927");
    bg.addColorStop(0.52, "#087542");
    bg.addColorStop(1, "#02261b");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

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

    ctx.save();
    ctx.strokeStyle = "#e52a32";
    ctx.lineWidth = 11;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(250, 378);
    ctx.lineTo(830, 378);
    ctx.stroke();
    ctx.restore();

    drawBrush(892, "#e21b2d", 36);
    drawBrush(952, "#087b45", 42);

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

    ctx.save();
    roundedRectPath(575, 468, 425, 345, 28);
    ctx.fillStyle = "rgba(2, 24, 16, 0.42)";
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 230, 160, 0.35)";
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.restore();

    if (customCaption) {
      drawText("শ্রদ্ধা ও ভালোবাসা", 787, 534, 34, "#ffe6a0", { shadow: true });
      drawWrappedText(customCaption, 787, 636, 29, "#ffffff", 365, 42, {
        maxLines: 3,
        shadow: true,
      });
    } else {
      drawText("শ্রদ্ধা", 787, 565, 72, "#ffe6a0", { shadow: true });
      drawText("ভালোবাসা", 787, 662, 66, "#ffffff", { shadow: true });
    }

    ctx.save();
    ctx.fillStyle = "#e52a32";
    roundedRectPath(712, 745, 70, 8, 4);
    ctx.fill();
    ctx.fillStyle = "#19a861";
    roundedRectPath(792, 745, 70, 8, 4);
    ctx.fill();
    ctx.restore();

    drawText(name || "আপনার নাম", 540, 1072, 72, "#ffffff", { shadow: true });
    drawText(district || "আপনার জেলা", 540, 1148, 46, "#ffe6a0", {
      weight: "600",
    });

    drawText("আমার বিজয়, আমার পরিচয়", 540, 1244, 34, "#ffffff");
    drawText("বাংলাদেশ • ১৬ ডিসেম্বর", 540, 1298, 26, "rgba(255,255,255,0.85)", {
      weight: "500",
    });
  } else if (design === "memorial") {
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, "#021810");
    bg.addColorStop(0.45, "#073d28");
    bg.addColorStop(1, "#021a11");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const sunGlow = ctx.createRadialGradient(540, 520, 30, 540, 520, 380);
    sunGlow.addColorStop(0, "rgba(235, 38, 52, 0.55)");
    sunGlow.addColorStop(0.5, "rgba(215, 30, 42, 0.16)");
    sunGlow.addColorStop(1, "rgba(2, 24, 16, 0)");
    ctx.fillStyle = sunGlow;
    ctx.fillRect(0, 140, W, 720);

    drawSunRays(540, 520, 680, "rgba(255, 224, 165, 0.04)");
    drawBokehStars(34, "rgba(255, 232, 175, 0.32)");

    ctx.save();
    const sunDisc = ctx.createRadialGradient(540, 490, 20, 540, 520, 155);
    sunDisc.addColorStop(0, "#ff4d58");
    sunDisc.addColorStop(1, "#c91826");
    ctx.fillStyle = sunDisc;
    ctx.beginPath();
    ctx.arc(540, 520, 145, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.save();
    roundedRectPath(355, 50, 370, 48, 24);
    ctx.fillStyle = "#c91826";
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 228, 160, 0.7)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    drawText("১৬ ডিসেম্বর • ১৯৭১", 540, 74, 27, "#ffffff", { weight: "600" });
    drawText("মহান বিজয় দিবস", 540, 152, 84, "#ffffff", { shadow: true });
    drawText("বীর শহীদদের প্রতি বিনম্র শ্রদ্ধা", 540, 214, 32, "#ffe4a0", {
      weight: "600",
    });

    drawSmritiSoudho(540, 608);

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

    drawWavingFlag(668, 720, 0.88, false);

    if (customCaption) {
      drawText("শ্রদ্ধায় অবনত", 744, 845, 40, "#ffe4a0", { shadow: true });
      drawWrappedText(customCaption, 744, 916, 26, "#ffffff", 430, 35, {
        maxLines: 2,
      });
    } else {
      drawText("শ্রদ্ধায় অবনত", 744, 864, 54, "#ffe4a0", { shadow: true });
      drawText("চেতনায় অম্লান বাংলাদেশ", 744, 926, 32, "#ffffff", {
        weight: "600",
      });
    }

    ctx.save();
    ctx.fillStyle = "#d92030";
    roundedRectPath(664, 982, 74, 7, 3.5);
    ctx.fill();
    ctx.fillStyle = "#16a05d";
    roundedRectPath(750, 982, 74, 7, 3.5);
    ctx.fill();
    ctx.restore();

    drawText(name || "আপনার নাম", 540, 1122, 68, "#ffffff", { shadow: true });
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
  } else if (design === "map") {
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#021c13");
    bg.addColorStop(0.5, "#084b30");
    bg.addColorStop(1, "#021810");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.04)";
    ctx.lineWidth = 1.5;
    for (let gx = 90; gx < W; gx += 90) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, H);
      ctx.stroke();
    }
    for (let gy = 90; gy < H; gy += 90) {
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(W, gy);
      ctx.stroke();
    }
    ctx.restore();

    drawSunRays(770, 500, 760, "rgba(255, 224, 160, 0.035)");
    drawBokehStars(34, "rgba(255, 232, 175, 0.35)");

    const sunGlow = ctx.createRadialGradient(780, 495, 20, 780, 495, 260);
    sunGlow.addColorStop(0, "rgba(229, 34, 48, 0.7)");
    sunGlow.addColorStop(0.55, "rgba(215, 28, 42, 0.25)");
    sunGlow.addColorStop(1, "rgba(2, 24, 16, 0)");
    ctx.fillStyle = sunGlow;
    ctx.beginPath();
    ctx.arc(780, 495, 260, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.fillStyle = "rgba(217, 32, 48, 0.88)";
    ctx.beginPath();
    ctx.arc(780, 495, 148, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.save();
    roundedRectPath(320, 48, 440, 48, 24);
    ctx.fillStyle = "#c91826";
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 228, 160, 0.75)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    drawText("১৬ ডিসেম্বর • স্বাধীন বাংলাদেশ", 540, 72, 27, "#ffffff", {
      weight: "600",
    });
    drawText("বিজয়ের মানচিত্র", 540, 152, 86, "#ffffff", { shadow: true });

    ctx.save();
    ctx.fillStyle = "#e52a32";
    roundedRectPath(430, 208, 100, 7, 3.5);
    ctx.fill();
    ctx.fillStyle = "#ffe4a0";
    roundedRectPath(544, 208, 100, 7, 3.5);
    ctx.fill();
    ctx.restore();

    drawUserPhoto({
      x: 84,
      y: 282,
      w: 432,
      h: 500,
      circle: false,
      radius: 34,
      borderColor: "#ffffff",
      borderWidth: 11,
      outerRingColor: "rgba(245, 212, 130, 0.8)",
    });

    drawBangladeshMap(548, 248, 448, 565);

    ctx.save();
    roundedRectPath(84, 845, 912, 322, 28);
    ctx.fillStyle = "rgba(2, 20, 13, 0.64)";
    ctx.fill();
    ctx.strokeStyle = "rgba(245, 212, 130, 0.52)";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    roundedRectPath(84, 845, 912, 322, 28);
    ctx.clip();
    ctx.fillStyle = "#d92030";
    ctx.fillRect(84, 845, 16, 322);
    ctx.restore();

    const mapCaption =
      customCaption ||
      "লাল-সবুজের পতাকা আর মানচিত্রে আমাদের চিরন্তন অস্তিত্ব।";
    drawWrappedText(mapCaption, 548, 916, 30, "#ffe4a0", 810, 42, {
      maxLines: 2,
    });

    ctx.save();
    ctx.strokeStyle = "rgba(245, 212, 130, 0.35)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(220, 982);
    ctx.lineTo(860, 982);
    ctx.stroke();
    ctx.restore();

    drawText(name || "আপনার নাম", 540, 1046, 66, "#ffffff", { shadow: true });
    drawText(district || "আপনার জেলা", 540, 1116, 38, "#f5d482", {
      weight: "600",
    });

    drawText("আমার বিজয়, আমার পরিচয়", 540, 1232, 34, "#ffffff");
    drawText("বাংলাদেশ • ১৬ ডিসেম্বর", 540, 1288, 26, "rgba(255,255,255,0.82)", {
      weight: "500",
    });
  } else if (design === "spotlight") {
    const bg = ctx.createRadialGradient(540, 540, 80, 540, 675, 860);
    bg.addColorStop(0, "#0a4c32");
    bg.addColorStop(0.58, "#042317");
    bg.addColorStop(1, "#02120c");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.fillStyle = "#c91826";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(440, 0);
    ctx.lineTo(0, 360);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#0b824a";
    ctx.beginPath();
    ctx.moveTo(440, 0);
    ctx.lineTo(505, 0);
    ctx.lineTo(0, 415);
    ctx.lineTo(0, 360);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#08663a";
    ctx.beginPath();
    ctx.moveTo(1080, 960);
    ctx.lineTo(1080, 1350);
    ctx.lineTo(620, 1350);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#c91826";
    ctx.beginPath();
    ctx.moveTo(1080, 915);
    ctx.lineTo(1080, 960);
    ctx.lineTo(620, 1350);
    ctx.lineTo(565, 1350);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    drawBokehStars(36, "rgba(255, 232, 175, 0.3)");
    drawWavingFlag(850, 60, 0.92, true);

    ctx.save();
    roundedRectPath(345, 50, 390, 46, 23);
    ctx.fillStyle = "rgba(201, 24, 38, 0.92)";
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 228, 160, 0.7)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    drawText("১৬ ডিসেম্বর • মহান বিজয় দিবস", 540, 73, 25, "#ffffff", {
      weight: "600",
    });
    drawText("লাল-সবুজের", 540, 148, 56, "#ffe4a0", { shadow: true });
    drawText("বিজয় গর্ব", 540, 234, 96, "#ffffff", { shadow: true });

    ctx.save();
    ctx.setLineDash([16, 12]);
    ctx.strokeStyle = "rgba(255, 228, 160, 0.7)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(540, 545, 272, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.strokeStyle = "#d92030";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(540, 545, 254, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    drawUserPhoto({
      x: 300,
      y: 305,
      w: 480,
      h: 480,
      circle: true,
      borderColor: "#ffffff",
      borderWidth: 12,
    });

    ctx.save();
    roundedRectPath(96, 834, 888, 124, 24);
    ctx.fillStyle = "rgba(3, 22, 15, 0.72)";
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 228, 160, 0.45)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    const spotCaption =
      customCaption ||
      "১৬ ডিসেম্বর মানে লাল-সবুজের গর্বে বুক ভরে নিশ্বাস নেওয়ার দিন।";
    drawWrappedText(spotCaption, 540, 896, 30, "#ffe4a0", 810, 42, {
      maxLines: 2,
    });

    drawText(name || "আপনার নাম", 540, 1032, 70, "#ffffff", { shadow: true });
    drawText(district || "আপনার জেলা", 540, 1104, 42, "#ffe4a0", {
      weight: "600",
    });

    drawText("আমার বিজয়, আমার পরিচয়", 540, 1218, 34, "#ffffff");
    drawText("বাংলাদেশ • ১৬ ডিসেম্বর", 540, 1274, 26, "rgba(255,255,255,0.85)", {
      weight: "500",
    });
  } else if (design === "portrait") {
    const bg = ctx.createRadialGradient(540, 440, 60, 540, 675, 860);
    bg.addColorStop(0, "#0d452f");
    bg.addColorStop(0.55, "#052217");
    bg.addColorStop(1, "#020f0a");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    drawSunRays(540, 560, 950, "rgba(245, 215, 145, 0.03)");
    drawBokehStars(40, "rgba(249, 227, 150, 0.35)");

    const goldGrad = createGoldGradient(60, 60, 1020, 1290);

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

    drawText("১৬ ডিসেম্বর • মহান বিজয় দিবস", 540, 198, 36, goldGrad);
    drawText("আমার বাংলাদেশ", 540, 266, 76, "#ffffff", { shadow: true });

    const halo = ctx.createRadialGradient(540, 595, 160, 540, 595, 380);
    halo.addColorStop(0, "rgba(249, 227, 150, 0.25)");
    halo.addColorStop(1, "rgba(249, 227, 150, 0)");
    ctx.fillStyle = halo;
    ctx.fillRect(140, 250, 800, 690);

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

    drawText("বিজয়ের শুভেচ্ছা", 540, 874, 30, "#ffffff");

    drawText(name || "আপনার নাম", 540, 972, 72, goldGrad, { shadow: true });
    drawText(district || "আপনার জেলা", 540, 1044, 42, "#ffffff", {
      weight: "600",
    });

    ctx.save();
    ctx.strokeStyle = "rgba(249, 227, 150, 0.5)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(270, 1100);
    ctx.lineTo(518, 1100);
    ctx.moveTo(562, 1100);
    ctx.lineTo(810, 1100);
    ctx.stroke();

    ctx.fillStyle = "#cc1928";
    ctx.translate(540, 1100);
    ctx.rotate(Math.PI / 4);
    ctx.fillRect(-8, -8, 16, 16);
    ctx.restore();

    const portraitCaption =
      customCaption || "স্বাধীনতার গৌরব • আমার বিজয়, আমার পরিচয়";
    drawWrappedText(portraitCaption, 540, 1164, 31, "#f7e1a0", 850, 40, {
      maxLines: 2,
    });

    drawText("বাংলাদেশ • ১৬ ডিসেম্বর", 540, 1236, 27, "rgba(255,255,255,0.78)", {
      weight: "500",
    });
  } else if (design === "heritage") {
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#f7ebd0");
    bg.addColorStop(0.5, "#ebd6a7");
    bg.addColorStop(1, "#dfc286");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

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

    ctx.save();
    const wm = ctx.createRadialGradient(770, 440, 10, 770, 440, 230);
    wm.addColorStop(0, "rgba(181, 29, 41, 0.14)");
    wm.addColorStop(1, "rgba(181, 29, 41, 0)");
    ctx.fillStyle = wm;
    ctx.beginPath();
    ctx.arc(770, 440, 230, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.strokeStyle = "#0e4d30";
    ctx.lineWidth = 13;
    ctx.strokeRect(34, 34, 1012, 1282);

    ctx.strokeStyle = "#9c6f34";
    ctx.lineWidth = 3;
    ctx.strokeRect(56, 56, 968, 1238);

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

    drawText(
      "১৯৭১  ★  ১৬ ডিসেম্বর  ★  মহান বিজয় দিবস",
      540,
      120,
      27,
      "#9e1c28",
      { family: serifFont }
    );

    drawText("আমাদের গৌরব,", 540, 212, 66, "#0e4d30", { family: serifFont });
    drawText("বিজয়ের ইতিহাস", 540, 298, 90, "#a61b26", { family: serifFont });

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

    drawWavingFlag(690, 396, 1.08, false);

    if (customCaption) {
      drawWrappedText(customCaption, 775, 580, 29, "#0e4d30", 385, 42, {
        family: serifFont,
        maxLines: 3,
      });
      drawText("শ্রদ্ধা ও ভালোবাসায়", 775, 686, 36, "#a61b26", {
        family: serifFont,
      });
    } else {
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
      });
    }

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
    drawText("★ ১৯৭১ ★", 775, 800, 18, "rgba(14, 77, 48, 0.78)");
    ctx.restore();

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
}

export default function EditorPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [step, setStep] = useState(1);
  const [photo, setPhoto] = useState("");
  const [loadedImg, setLoadedImg] = useState<HTMLImageElement | null>(null);
  const [fontsTick, setFontsTick] = useState(0);

  const [name, setName] = useState("");
  const [district, setDistrict] = useState("");
  const [caption, setCaption] = useState("");
  const [activeTab, setActiveTab] = useState("short");
  const [copiedIdx, setCopiedIdx] = useState<string | null>(null);

  const [design, setDesign] = useState("hero");
  const [zoom, setZoom] = useState(1);
  const [posX, setPosX] = useState(0);
  const [posY, setPosY] = useState(0);

  const [isPublic, setIsPublic] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [loadingMsgIndex, setLoadingMsgIndex] = useState(0);
  const [uploadError, setUploadError] = useState("");
  const [imgbbResult, setImgbbResult] = useState<ImgbbShareResult | null>(null);
  const [copiedType, setCopiedType] = useState<string | null>(null);
  const [shareStatus, setShareStatus] = useState("");

  const [sharedPosterImg, setSharedPosterImg] = useState("");
  const [sharedSenderName, setSharedSenderName] = useState("");
  const [sharedPosterId, setSharedPosterId] = useState<number | null>(null);
  const [sharedLikes, setSharedLikes] = useState(0);
  const [hasLikedShared, setHasLikedShared] = useState(false);

  useEffect(() => {
    if (!isUploading) return;
    const interval = setInterval(() => {
      setLoadingMsgIndex((prev) => (prev + 1) % loadingMessages.length);
    }, 1500);
    return () => clearInterval(interval);
  }, [isUploading]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    let cancelled = false;

    const timer = setTimeout(() => {
      const params = new URLSearchParams(window.location.search);
      const idParam = params.get("id");
      const posterParam = params.get("poster");
      const d = params.get("design");
      const n = params.get("name");
      const dist = params.get("district");
      const c = params.get("caption");

      if (idParam && supabase) {
        supabase
          .from("posters")
          .select("id, name, district, design, caption, image_url, likes")
          .eq("id", Number(idParam))
          .single()
          .then(({ data }) => {
            if (!cancelled && data) {
              setSharedPosterImg(data.image_url);
              setSharedSenderName(data.name);
              setSharedPosterId(data.id);
              setSharedLikes(data.likes ?? 0);
              if (data.design && designs.some((i) => i.id === data.design)) {
                setDesign(data.design);
              }
            }
          });
      }

      if (posterParam) {
        setSharedPosterImg(posterParam);
        if (n) setSharedSenderName(n);
      }

      let hasTemplateParams = false;
      if (d && designs.some((item) => item.id === d)) {
        setDesign(d);
        hasTemplateParams = true;
      }
      if (n) {
        setName(n);
        hasTemplateParams = true;
      }
      if (dist) {
        setDistrict(dist);
        hasTemplateParams = true;
      }
      if (c) {
        setCaption(c);
        hasTemplateParams = true;
      }
      if (!idParam && !posterParam && hasTemplateParams) {
        setStep(2);
      }
    }, 0);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const linkId = "victory-poster-google-fonts";
    let active = true;

    const loadFonts = () => {
      if (typeof document === "undefined" || !document.fonts) return;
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

  useEffect(() => {
    if (!photo) return;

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

  const activeImg = photo ? loadedImg : null;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    renderPoster({
      ctx,
      design,
      name,
      district,
      caption,
      loadedImg: activeImg,
      zoom,
      posX,
      posY,
    });
  }, [activeImg, fontsTick, name, district, caption, design, zoom, posX, posY, step]);

  function goToStep(nextStep: number) {
    setStep(nextStep);
    if (typeof window !== "undefined") {
      requestAnimationFrame(() => {
        try {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } catch {
          window.scrollTo(0, 0);
        }
      });
    }
  }

  function clamp(val: number, min: number, max: number) {
    return Math.min(max, Math.max(min, val));
  }

  function nudgePosition(dx: number, dy: number) {
    setPosX((x) => clamp(x + dx, -100, 100));
    setPosY((y) => clamp(y + dy, -100, 100));
    setImgbbResult(null);
  }

  function nudgeZoom(delta: number) {
    setZoom((z) => Number(clamp(z + delta, 1, 3).toFixed(1)));
    setImgbbResult(null);
  }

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
      setImgbbResult(null);
    };
    reader.readAsDataURL(file);
  }

  function copyText(text: string, tag: string) {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedType(tag);
    setTimeout(() => setCopiedType(null), 2000);
  }

  function copyCaption(text: string, id: string) {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedIdx(id);
    setTimeout(() => setCopiedIdx(null), 1600);
  }

  function downloadPoster() {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const link = document.createElement("a");
    link.download = `amar-bijoy-${design}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  async function handleSharedLike() {
    if (!sharedPosterId || !supabase || hasLikedShared) return;
    setHasLikedShared(true);
    setSharedLikes((prev) => prev + 1);
    try {
      await supabase.rpc("increment_poster_likes", {
        poster_id: sharedPosterId,
      });
    } catch {}
  }

  async function uploadToImgbbAndCreateLink() {
    const canvas = canvasRef.current;
    if (!canvas) return;

    setIsUploading(true);
    setLoadingMsgIndex(0);
    setUploadError("");

    try {
      const jpegDataUrl = canvas.toDataURL("image/jpeg", 0.92);
      const base64Image = jpegDataUrl.split(",")[1] ?? "";
      const jpegBlob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/jpeg", 0.92)
      );

      let directUrl = "";
      let viewerUrl = "";

      // ১. প্রথমে ImgBB API v1-এ আপলোডের চেষ্টা
      try {
        const formData = new FormData();
        formData.append("image", base64Image);
        formData.append("name", `amar-bijoy-${design}-${Date.now()}`);

        const response = await fetch(
          `https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`,
          {
            method: "POST",
            body: formData,
          }
        );
        const json = await response.json();

        if (response.ok && json?.success && json?.data?.url) {
          directUrl = json.data.url;
          viewerUrl = json.data.url_viewer || json.data.url;
        }
      } catch {
        // ImgBB ব্যর্থ হলে Supabase Storage ব্যাকআপে যাবে
      }

      // ২. ImgBB এরর দিলে অটোমেটিক Supabase Storage-এ আপলোড
      if (!directUrl && supabase && jpegBlob) {
        const fileName = `poster-${design}-${Date.now()}-${Math.random()
          .toString(36)
          .slice(2, 7)}.jpg`;

        const { data: storageData, error: storageError } =
          await supabase.storage.from("posters").upload(fileName, jpegBlob, {
            contentType: "image/jpeg",
            upsert: false,
          });

        if (storageError) {
          throw new Error(`Storage error: ${storageError.message}`);
        }

        if (storageData?.path) {
          const { data: publicData } = supabase.storage
            .from("posters")
            .getPublicUrl(storageData.path);
          directUrl = publicData.publicUrl;
          viewerUrl = publicData.publicUrl;
        }
      }

      if (!directUrl) {
        throw new Error(
          "ছবি আপলোড করা যায়নি। দয়া করে আবার চেষ্টা করুন বা ইন্টারনেট চেক করুন।"
        );
      }

      const fallbackParams = new URLSearchParams();
      fallbackParams.set("poster", directUrl);
      fallbackParams.set("design", design);
      if (name.trim()) fallbackParams.set("name", name.trim());

      let appShareUrl =
        typeof window !== "undefined"
          ? `${window.location.origin}${window.location.pathname}?${fallbackParams.toString()}`
          : viewerUrl;

      // ৩. Supabase ডাটাবেসে (posters টেবিলে) সেভ করা
      if (supabase) {
        const { data: savedRow, error: dbError } = await supabase
          .from("posters")
          .insert({
            name: (name.trim() || "বাংলাদেশি").slice(0, 80),
            district: (district.trim() || "বাংলাদেশ").slice(0, 60),
            design,
            design_name:
              designs.find((d) => d.id === design)?.name || "বিজয় পোস্টার",
            caption: caption.trim().slice(0, 250),
            image_url: directUrl,
            is_public: isPublic,
          })
          .select("id")
          .single();

        if (dbError) {
          throw new Error(`Database error: ${dbError.message}`);
        }

        if (savedRow?.id && typeof window !== "undefined") {
          appShareUrl = `${window.location.origin}${window.location.pathname}?id=${savedRow.id}`;
        }
      }

      setImgbbResult({
        directUrl,
        viewerUrl,
        appShareUrl,
      });

      try {
        const existing = JSON.parse(
          localStorage.getItem("amar_bijoy_gallery") || "[]"
        );
        const newItem = {
          id: `user-${Date.now()}`,
          design,
          designName:
            designs.find((d) => d.id === design)?.name || "বিজয় পোস্টার",
          name: name.trim() || "বাংলাদেশি",
          district: district.trim() || "বাংলাদেশ",
          imageUrl: directUrl,
          isUserCreated: true,
        };
        const updated = [
          newItem,
          ...(Array.isArray(existing) ? existing : []),
        ].slice(0, 12);
        localStorage.setItem("amar_bijoy_gallery", JSON.stringify(updated));
      } catch {}
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।";
      setUploadError(msg);
    } finally {
      setIsUploading(false);
    }
  }

  async function sharePosterImage() {
    const canvas = canvasRef.current;
    if (!canvas) return;

    setShareStatus("প্রস্তুত হচ্ছে...");
    try {
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/png")
      );
      if (!blob) throw new Error("Blob error");

      const file = new File([blob], `amar-bijoy-${design}.png`, {
        type: "image/png",
      });
      const shareText =
        caption.trim() ||
        "আমার বিজয়, আমার পরিচয় 🇧🇩 মহান বিজয় দিবসের শুভেচ্ছা!";

      if (
        typeof navigator !== "undefined" &&
        navigator.canShare &&
        navigator.canShare({ files: [file] })
      ) {
        await navigator.share({
          title: "আমার বিজয়, আমার পরিচয় 🇧🇩",
          text: shareText,
          files: [file],
        });
        setShareStatus("শেয়ার সম্পন্ন ✓");
      } else {
        await uploadToImgbbAndCreateLink();
        setShareStatus("লিংক তৈরি হয়েছে ✓");
      }
    } catch {
      setShareStatus("");
    } finally {
      setTimeout(() => setShareStatus(""), 2500);
    }
  }

  const currentCaptions =
    captionCategories.find((c) => c.id === activeTab)?.items ?? [];

  return (
    <main className="min-h-screen bg-slate-100 px-3 py-4">
      {isUploading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-emerald-950/85 p-4 backdrop-blur-md">
          <div className="relative w-full max-w-sm overflow-hidden rounded-3xl border-2 border-amber-300/60 bg-gradient-to-b from-[#043b24] via-[#022416] to-[#01160d] p-7 text-center text-white shadow-2xl">
            <div
              className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full opacity-20"
              style={{
                background:
                  "repeating-conic-gradient(from 0deg, #fde68a 0deg 10deg, transparent 10deg 25deg)",
                animation: "spin 16s linear infinite",
              }}
            />

            <div className="relative mx-auto mb-5 flex h-28 w-28 items-center justify-center">
              <div className="absolute inset-0 animate-spin rounded-full border-4 border-dashed border-amber-300/80 border-t-red-500" />
              <div className="absolute inset-2 animate-pulse rounded-full bg-emerald-700/60" />
              <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-red-700 shadow-[0_0_28px_rgba(239,68,68,0.85)]">
                <svg
                  viewBox="0 0 60 36"
                  className="h-7 w-11 rounded shadow-md"
                  aria-hidden="true"
                >
                  <rect width="60" height="36" fill="#006a4e" />
                  <circle cx="27" cy="18" r="10.5" fill="#f42a41" />
                </svg>
              </div>
            </div>

            <h3 className="relative text-lg font-bold text-amber-200">
              বিজয়ের পোস্টার আপলোড হচ্ছে
            </h3>

            <p className="relative mt-2 min-h-[40px] text-sm font-medium text-emerald-100">
              {loadingMessages[loadingMsgIndex]}
            </p>

            <div className="relative mt-4 h-2.5 w-full overflow-hidden rounded-full border border-amber-300/30 bg-emerald-950">
              <div className="h-full w-2/3 animate-pulse rounded-full bg-gradient-to-r from-emerald-500 via-red-500 to-amber-300" />
            </div>

            <p className="relative mt-3 text-[11px] text-emerald-200/80">
              অনুগ্রহ করে কয়েক সেকেন্ড অপেক্ষা করুন 🇧🇩
            </p>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-2xl space-y-4">
        <header className="flex items-center justify-between rounded-2xl bg-green-900 px-4 py-3.5 text-white shadow-lg">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🇧🇩</span>
            <div>
              <h1 className="text-lg font-bold leading-tight sm:text-xl">
                আমার বিজয়, আমার পরিচয়
              </h1>
              <p className="text-[11px] text-green-100">
                ধাপে ধাপে বিজয় দিবসের পোস্টার তৈরি
              </p>
            </div>
          </div>

          <Link
            href="/"
            className="shrink-0 rounded-xl bg-white/15 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/25"
          >
            🏠 হোমপেজ
          </Link>
        </header>

        {sharedPosterImg ? (
          <section className="space-y-4 rounded-2xl border-2 border-green-600 bg-white p-4 shadow-lg">
            <div className="text-center">
              <span className="inline-block rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-700">
                🇧🇩 মহান বিজয় দিবসের শুভেচ্ছা
              </span>
              <h2 className="mt-2 text-lg font-bold text-green-900">
                {sharedSenderName
                  ? `${sharedSenderName}-এর তৈরি বিজয় পোস্টার`
                  : "শেয়ার করা বিজয় দিবসের পোস্টার"}
              </h2>
            </div>

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={sharedPosterImg}
              alt="শেয়ার করা বিজয় দিবসের পোস্টার"
              className="w-full rounded-xl border shadow"
            />

            <div className="flex flex-wrap items-center justify-center gap-3">
              {sharedPosterId && (
                <button
                  type="button"
                  onClick={handleSharedLike}
                  className={`cursor-pointer rounded-xl px-4 py-2.5 text-sm font-bold shadow transition active:scale-95 ${
                    hasLikedShared
                      ? "bg-red-600 text-white"
                      : "border border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
                  }`}
                >
                  ❤️ ভালোবাসা দিন ({sharedLikes})
                </button>
              )}
              <a
                href={sharedPosterImg}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-slate-800 px-4 py-2.5 text-sm font-bold text-white shadow"
              >
                🔍 বড় করে দেখুন / সেভ করুন
              </a>
            </div>

            <button
              type="button"
              onClick={() => {
                setSharedPosterImg("");
                setSharedPosterId(null);
                goToStep(1);
              }}
              className="w-full cursor-pointer rounded-xl bg-green-700 p-3.5 text-sm font-bold text-white shadow hover:bg-green-800"
            >
              ✨ আপনিও নিজের ছবি দিয়ে তৈরি করুন
            </button>
          </section>
        ) : (
          <>
            <nav className="sticky top-2 z-20 grid grid-cols-4 gap-1.5 rounded-2xl bg-white/95 p-2 shadow-md backdrop-blur">
              {steps.map((s) => (
                <button
                  type="button"
                  key={s.id}
                  onClick={() => goToStep(s.id)}
                  className={`cursor-pointer rounded-xl px-1.5 py-2 text-center text-xs font-bold transition sm:text-sm ${
                    step === s.id
                      ? "bg-green-700 text-white shadow"
                      : "bg-slate-100 text-slate-700 hover:bg-green-50"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </nav>

            {step === 1 && (
              <section className="space-y-4 rounded-2xl bg-white p-4 shadow">
                <h2 className="text-xl font-bold text-green-900">
                  ১. আপনার তথ্য ও ছবি
                </h2>

                <div>
                  <label className="mb-1.5 block font-semibold text-slate-700">
                    নিজের ছবি আপলোড করুন
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={uploadPhoto}
                    className="w-full rounded-xl border border-dashed border-green-500 bg-green-50/40 p-3 text-sm"
                  />
                  {photo && (
                    <p className="mt-1.5 text-xs font-semibold text-green-700">
                      ✓ ছবি আপলোড সম্পন্ন হয়েছে!
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-sm font-semibold text-slate-700">
                    আপনার নাম
                  </label>
                  <input
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setImgbbResult(null);
                    }}
                    placeholder="আপনার নাম লিখুন"
                    className="w-full rounded-xl border p-3"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-semibold text-slate-700">
                    আপনার জেলা
                  </label>
                  <input
                    value={district}
                    onChange={(e) => {
                      setDistrict(e.target.value);
                      setImgbbResult(null);
                    }}
                    placeholder="আপনার জেলার নাম লিখুন"
                    className="w-full rounded-xl border p-3"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => goToStep(2)}
                  className="w-full cursor-pointer rounded-xl bg-green-700 p-3.5 text-base font-bold text-white shadow transition hover:bg-green-800 active:scale-95"
                >
                  পরবর্তী ধাপ: ডিজাইন বাছাই ▶
                </button>
              </section>
            )}

            <section
              className={
                step >= 2 ? "rounded-2xl bg-white p-3 shadow" : "hidden"
              }
            >
              <div className="mb-2 flex items-center justify-between px-1">
                <span className="text-sm font-bold text-green-900">
                  লাইভ পোস্টার প্রিভিউ
                </span>
                <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-semibold text-green-800">
                  {designs.find((d) => d.id === design)?.name}
                </span>
              </div>

              <canvas
                ref={canvasRef}
                width={1080}
                height={1350}
                className="w-full rounded-xl border shadow"
              />
            </section>

            {step === 2 && (
              <section className="space-y-3 rounded-2xl bg-white p-4 shadow">
                <h2 className="text-xl font-bold text-green-900">
                  ২. ডিজাইন নির্বাচন (৬টি টেমপ্লেট)
                </h2>

                <div className="grid grid-cols-2 gap-3">
                  {designs.map((item) => (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => {
                        setDesign(item.id);
                        setImgbbResult(null);
                      }}
                      className={`flex cursor-pointer flex-col items-start rounded-xl border-2 p-3 text-left transition ${
                        design === item.id
                          ? "border-green-700 bg-green-100 text-green-900 shadow-sm"
                          : "border-slate-200 bg-white hover:border-green-300"
                      }`}
                    >
                      <span className="text-sm font-bold">{item.name}</span>
                      <span className="mt-1 rounded bg-white/80 px-2 py-0.5 text-[11px] font-semibold text-green-800">
                        {item.tag}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => goToStep(1)}
                    className="w-1/3 cursor-pointer rounded-xl bg-slate-200 p-3 text-sm font-bold text-slate-800"
                  >
                    ◀ আগের ধাপ
                  </button>
                  <button
                    type="button"
                    onClick={() => goToStep(3)}
                    className="w-2/3 cursor-pointer rounded-xl bg-green-700 p-3 text-sm font-bold text-white shadow hover:bg-green-800"
                  >
                    পরবর্তী: ক্যাপশন বাছাই ▶
                  </button>
                </div>
              </section>
            )}

            {step === 3 && (
              <section className="space-y-3 rounded-2xl bg-white p-4 shadow">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-green-900">
                    ৩. বিজয়ের ক্যাপশন / বাণী
                  </h2>
                  {caption && (
                    <button
                      type="button"
                      onClick={() => {
                        setCaption("");
                        setImgbbResult(null);
                      }}
                      className="cursor-pointer rounded-lg bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-200"
                    >
                      ডিফল্টে ফিরুন
                    </button>
                  )}
                </div>

                <input
                  value={caption}
                  onChange={(e) => {
                    setCaption(e.target.value);
                    setImgbbResult(null);
                  }}
                  placeholder="নিজের ক্যাপশন লিখুন বা নিচ থেকে বাছাই করুন..."
                  className="w-full rounded-xl border p-3 text-sm"
                />

                <div className="flex flex-wrap gap-2">
                  {captionCategories.map((cat) => (
                    <button
                      type="button"
                      key={cat.id}
                      onClick={() => setActiveTab(cat.id)}
                      className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                        activeTab === cat.id
                          ? "bg-green-700 text-white"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                <div className="space-y-2">
                  {currentCaptions.map((item, idx) => {
                    const key = `${activeTab}-${idx}`;
                    const selected = caption === item;
                    return (
                      <div
                        key={key}
                        className={`flex items-center justify-between gap-2 rounded-xl border p-2.5 text-sm transition ${
                          selected
                            ? "border-green-600 bg-green-50 text-green-950"
                            : "border-slate-200 bg-slate-50 hover:border-green-300"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setCaption(item);
                            setImgbbResult(null);
                          }}
                          className="flex-1 cursor-pointer text-left leading-snug"
                        >
                          {item}
                        </button>
                        <button
                          type="button"
                          onClick={() => copyCaption(item, key)}
                          className="shrink-0 cursor-pointer rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                        >
                          {copiedIdx === key ? "কপি ✓" : "কপি"}
                        </button>
                      </div>
                    );
                  })}
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => goToStep(2)}
                    className="w-1/3 cursor-pointer rounded-xl bg-slate-200 p-3 text-sm font-bold text-slate-800"
                  >
                    ◀ আগের ধাপ
                  </button>
                  <button
                    type="button"
                    onClick={() => goToStep(4)}
                    className="w-2/3 cursor-pointer rounded-xl bg-green-700 p-3 text-sm font-bold text-white shadow hover:bg-green-800"
                  >
                    পরবর্তী: ছবি সাজান ও শেয়ার ▶
                  </button>
                </div>
              </section>
            )}

            {step === 4 && (
              <>
                <section className="space-y-4 rounded-2xl bg-white p-4 shadow">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-green-900">
                      ৪. ছবি সাজান (পোস্টার দেখে সরান)
                    </h2>
                    <button
                      type="button"
                      onClick={() => {
                        setZoom(1);
                        setPosX(0);
                        setPosY(0);
                        setImgbbResult(null);
                      }}
                      className="cursor-pointer rounded-lg bg-slate-200 px-3 py-1.5 text-xs font-bold text-slate-800 hover:bg-slate-300"
                    >
                      ↺ রিসেট
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-4 rounded-xl bg-slate-50 p-3 sm:grid-cols-2">
                    <div className="flex flex-col items-center justify-center">
                      <span className="mb-2 text-xs font-bold text-slate-600">
                        তীর বাটনে (∆) ছবি সরান
                      </span>
                      <div className="grid grid-cols-3 gap-1.5">
                        <div />
                        <button
                          type="button"
                          onClick={() => nudgePosition(0, -6)}
                          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border bg-white text-lg font-bold text-green-800 shadow-sm active:scale-95"
                          aria-label="উপরে সরান"
                        >
                          ▲
                        </button>
                        <div />
                        <button
                          type="button"
                          onClick={() => nudgePosition(-6, 0)}
                          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border bg-white text-lg font-bold text-green-800 shadow-sm active:scale-95"
                          aria-label="বামে সরান"
                        >
                          ◀
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setPosX(0);
                            setPosY(0);
                            setImgbbResult(null);
                          }}
                          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl bg-green-100 text-sm font-bold text-green-900 active:scale-95"
                          title="মাঝে আনুন"
                        >
                          ●
                        </button>
                        <button
                          type="button"
                          onClick={() => nudgePosition(6, 0)}
                          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border bg-white text-lg font-bold text-green-800 shadow-sm active:scale-95"
                          aria-label="ডানে সরান"
                        >
                          ▶
                        </button>
                        <div />
                        <button
                          type="button"
                          onClick={() => nudgePosition(0, 6)}
                          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border bg-white text-lg font-bold text-green-800 shadow-sm active:scale-95"
                          aria-label="নিচে সরান"
                        >
                          ▼
                        </button>
                        <div />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <div className="mb-1 flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-700">
                            Zoom: {zoom.toFixed(1)}x
                          </span>
                          <div className="flex gap-1.5">
                            <button
                              type="button"
                              onClick={() => nudgeZoom(-0.1)}
                              className="cursor-pointer rounded-lg border bg-white px-2.5 py-0.5 text-sm font-bold shadow-sm active:scale-95"
                            >
                              −
                            </button>
                            <button
                              type="button"
                              onClick={() => nudgeZoom(0.1)}
                              className="cursor-pointer rounded-lg border bg-white px-2.5 py-0.5 text-sm font-bold shadow-sm active:scale-95"
                            >
                              +
                            </button>
                          </div>
                        </div>
                        <input
                          type="range"
                          min="1"
                          max="3"
                          step="0.1"
                          value={zoom}
                          onChange={(e) => {
                            setZoom(Number(e.target.value));
                            setImgbbResult(null);
                          }}
                          className="w-full accent-green-700"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-bold text-slate-700">
                          ডানে-বামে: {posX}
                        </label>
                        <input
                          type="range"
                          min="-100"
                          max="100"
                          value={posX}
                          onChange={(e) => {
                            setPosX(Number(e.target.value));
                            setImgbbResult(null);
                          }}
                          className="w-full accent-green-700"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-bold text-slate-700">
                          উপরে-নিচে: {posY}
                        </label>
                        <input
                          type="range"
                          min="-100"
                          max="100"
                          value={posY}
                          onChange={(e) => {
                            setPosY(Number(e.target.value));
                            setImgbbResult(null);
                          }}
                          className="w-full accent-green-700"
                        />
                      </div>
                    </div>
                  </div>
                </section>

                <section className="space-y-3 rounded-2xl bg-white p-4 shadow">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={downloadPoster}
                      className="w-full cursor-pointer rounded-xl bg-green-700 p-4 text-base font-bold text-white shadow-lg transition hover:bg-green-800 active:scale-95"
                    >
                      ⬇ ছবি ডাউনলোড করুন
                    </button>

                    <button
                      type="button"
                      onClick={sharePosterImage}
                      className="w-full cursor-pointer rounded-xl bg-red-600 p-4 text-base font-bold text-white shadow-lg transition hover:bg-red-700 active:scale-95"
                    >
                      📤 ছবি শেয়ার করুন
                    </button>
                  </div>

                  {shareStatus && (
                    <p className="text-center text-xs font-bold text-green-700">
                      {shareStatus}
                    </p>
                  )}

                  <div className="rounded-xl border border-green-200 bg-green-50/60 p-3.5">
                    <label className="mb-2.5 flex cursor-pointer items-center gap-2 text-xs font-semibold text-green-950">
                      <input
                        type="checkbox"
                        checked={isPublic}
                        onChange={(e) => setIsPublic(e.target.checked)}
                        className="h-4 w-4 accent-green-700"
                      />
                      হোমপেজের লাইভ গ্যালারিতে আমার পোস্টার দেখান 🇧🇩
                    </label>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-bold text-green-950">
                          🚩 ছবিসহ স্থায়ী শেয়ার লিংক
                        </h3>
                        <p className="text-[11px] text-slate-600">
                          বন্ধুরা লিংক খুললেই সরাসরি আপনার ছবিওয়ালা পোস্টার দেখবে
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={isUploading}
                        onClick={uploadToImgbbAndCreateLink}
                        className="cursor-pointer rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white shadow transition hover:bg-slate-800 active:scale-95 disabled:opacity-50"
                      >
                        {imgbbResult
                          ? "🔄 নতুন লিংক তৈরি"
                          : "🔗 ছবিসহ লিংক তৈরি করুন"}
                      </button>
                    </div>

                    {uploadError && (
                      <p className="mt-2 rounded-lg bg-red-50 p-2 text-xs font-semibold text-red-700">
                        ⚠️ {uploadError}
                      </p>
                    )}

                    {imgbbResult && (
                      <div className="mt-3 space-y-2.5 border-t border-green-200 pt-3">
                        <div>
                          <label className="mb-1 block text-[11px] font-bold text-green-900">
                            ১. অ্যাপের শর্ট শেয়ার লিংক:
                          </label>
                          <div className="flex gap-2">
                            <input
                              readOnly
                              value={imgbbResult.appShareUrl}
                              className="w-full rounded-lg border bg-white px-2.5 py-2 text-xs text-slate-700"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                copyText(imgbbResult.appShareUrl, "app")
                              }
                              className="shrink-0 cursor-pointer rounded-lg bg-green-700 px-3 py-2 text-xs font-bold text-white"
                            >
                              {copiedType === "app" ? "কপি ✓" : "কপি"}
                            </button>
                          </div>
                        </div>

                        <div>
                          <label className="mb-1 block text-[11px] font-bold text-green-900">
                            ২. সরাসরি ছবির লিংক (WhatsApp/FB প্রিভিউসহ):
                          </label>
                          <div className="flex gap-2">
                            <input
                              readOnly
                              value={imgbbResult.viewerUrl}
                              className="w-full rounded-lg border bg-white px-2.5 py-2 text-xs text-slate-700"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                copyText(imgbbResult.viewerUrl, "viewer")
                              }
                              className="shrink-0 cursor-pointer rounded-lg bg-slate-700 px-3 py-2 text-xs font-bold text-white"
                            >
                              {copiedType === "viewer" ? "কপি ✓" : "কপি"}
                            </button>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2 pt-1">
                          <a
                            href={`https://wa.me/?text=${encodeURIComponent(
                              `আমার বিজয়, আমার পরিচয় 🇧🇩 আমার তৈরি বিজয় দিবসের পোস্টার দেখুন: ${imgbbResult.appShareUrl}`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm"
                          >
                            WhatsApp-এ পাঠান
                          </a>
                          <a
                            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                              imgbbResult.viewerUrl
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm"
                          >
                            Facebook-এ শেয়ার
                          </a>
                        </div>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => goToStep(3)}
                    className="w-full cursor-pointer rounded-xl bg-slate-200 p-3 text-sm font-bold text-slate-800"
                  >
                    ◀ ক্যাপশন বা ডিজাইন বদলাতে পেছনে যান
                  </button>
                </section>
              </>
            )}
          </>
        )}

        <p className="pb-5 text-center text-sm text-slate-500">
          তৈরি করুন • সাজান • নিজের বিজয় উদযাপন করুন 🇧🇩
        </p>
      </div>
    </main>
  );
}