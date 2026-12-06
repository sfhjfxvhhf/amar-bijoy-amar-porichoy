// এডিটর থেকে হোমপেজ গ্যালারিতে সেভ করা
try {
  const existing = JSON.parse(
    localStorage.getItem("amar_bijoy_gallery") || "[]"
  );
  const newItem = {
    id: `user-${Date.now()}`,
    design,
    designName: designs.find((d) => d.id === design)?.name || "বিজয় পোস্টার",
    name: name.trim() || "বাংলাদেশি",
    district: district.trim() || "বাংলাদেশ",
    imageUrl: directUrl,
    isUserCreated: true,
  };
  const updated = [newItem, ...(Array.isArray(existing) ? existing : [])].slice(
    0,
    12
  );
  localStorage.setItem("amar_bijoy_gallery", JSON.stringify(updated));
} catch {}