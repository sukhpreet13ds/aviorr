"use client";

import { useEffect, useState } from "react";
import { FiUpload } from "react-icons/fi";
import AdminShell from "@/components/Admin/AdminShell";

export default function AdminWebsiteSettingsPage() {
  const [savedMsg, setSavedMsg] = useState("");
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    heroTitle: "Crafted for the Road",
    heroSubtitle:
      "Elevated automotive & personal fragrances engineered for unforgettable journeys.",
    heroImage: "/assets/heroBg.webp",
    heroVideoName: "/assets/hero-vide.mp4",
    phone: "+971 4 123 4567",
    email: "support@aviorr.com",
    address: "Aviorr Fragrance House, Dubai, United Arab Emirates",
    facebook: "https://facebook.com/aviorr",
    instagram: "https://instagram.com/aviorr",
    youtube: "https://youtube.com/aviorr",
    whatsapp: "https://wa.me/97141234567",
    showFacebook: true,
    showInstagram: true,
    showYoutube: true,
    showWhatsapp: true,
    showMegaMenuProducts: true,
  });

  const [machines, setMachines] = useState([
    { name: "AVIORR Nexo Black", subName: "Smart Car Diffuser", price: "AED 333.00", productId: "aviorr-nexo-black-smart-car-diffuser", image: "/assets/product1.png" },
    { name: "AVIORR Nexo White", subName: "Smart Car Diffuser", price: "AED 333.00", productId: "aviorr-nexo-white-smart-car-diffuser", image: "/assets/product2.png" },
    { name: "AVIORR Onyx Black", subName: "Smart Car Diffuser", price: "AED 288.00", productId: "aviorr-onyx-black-smart-car-diffuser", image: "/assets/product3.png" },
    { name: "AVIORR Onyx Silver", subName: "Smart Car Diffuser", price: "AED 288.00", productId: "aviorr-onyx-silver-smart-car-diffuser", image: "/assets/productnew.jpg" },
  ]);
  const [machineFiles, setMachineFiles] = useState({});
  const [heroImageFile, setHeroImageFile] = useState(null);
  const [categoryBoxes, setCategoryBoxes] = useState([
    {
      title: "Car Diffusers",
      subtitle: "Nexo and Onyx. Each includes a fragrance.",
      linkText: "SHOP DIFFUSER",
      href: "/car-diffusers",
      image: "/assets/product1.png",
    },
    {
      title: "Aroma Oil Refills",
      subtitle: "Eight fragrances. 20ml. Made in Dubai.",
      linkText: "SHOP REFILL",
      href: "/fragrances",
      image: "/assets/productnew.jpg",
    },
  ]);
  const [categoryBoxFiles, setCategoryBoxFiles] = useState({});

  useEffect(() => {
    fetch("/api/website-settings", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (!d.settings) return;
        const { machines: loadedMachines, categoryBoxes: loadedBoxes, ...rest } = d.settings;
        setForm((prev) => ({ ...prev, ...rest }));
        if (Array.isArray(loadedMachines) && loadedMachines.length === 4) {
          setMachines(loadedMachines);
        }
        if (Array.isArray(loadedBoxes) && loadedBoxes.length === 2) {
          setCategoryBoxes(loadedBoxes);
        }
      })
      .catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      fd.append("settings", JSON.stringify({ ...form, machines, categoryBoxes }));
      Object.entries(machineFiles).forEach(([idx, file]) => {
        if (file) fd.append(`machineImage_${idx}`, file);
      });
      Object.entries(categoryBoxFiles).forEach(([idx, file]) => {
        if (file) fd.append(`categoryBoxImage_${idx}`, file);
      });
      if (heroImageFile) {
        fd.append("heroImageFile", heroImageFile);
      }

      const res = await fetch("/api/website-settings", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save website settings");
      if (data.settings?.machines) {
        setMachines(data.settings.machines);
      }
      if (data.settings?.categoryBoxes) {
        setCategoryBoxes(data.settings.categoryBoxes);
      }
      setMachineFiles({});
      setCategoryBoxFiles({});
      setSavedMsg("Website settings saved successfully!");
      setTimeout(() => setSavedMsg(""), 3000);
    } catch (err) {
      setSavedMsg(err.message || "Failed to save website settings.");
      setTimeout(() => setSavedMsg(""), 3000);
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminShell title="Website Setting">
      {savedMsg && <div className="admin-toast-popup">{savedMsg}</div>}

      <form className="admin-form-card" onSubmit={handleSubmit}>
        <h2>Hero Section</h2>
        <div className="admin-form-grid-2">
          <div className="auth-field">
            <label htmlFor="ws-title">Hero Title</label>
            <input
              id="ws-title"
              type="text"
              value={form.heroTitle}
              onChange={(e) => setForm({ ...form, heroTitle: e.target.value })}
            />
          </div>
          <div className="auth-field">
            <label>Hero Background Video</label>
            <label className="admin-file-drop">
              <FiUpload size={16} />
              <span>{form.heroVideoName}</span>
              <input
                type="file"
                accept="video/*"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) setForm({ ...form, heroVideoName: f.name });
                }}
              />
            </label>
          </div>
        </div>
        <div className="auth-field">
          <label>Hero Background Image (100vh Banner)</label>
          <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            <img
              src={form.heroImage || "/assets/heroBg.webp"}
              alt="Hero Background"
              style={{ width: 96, height: 56, objectFit: "cover", borderRadius: 6, border: "1px solid #e2e8f0" }}
            />
            <label className="admin-file-drop" style={{ flex: 1 }}>
              <FiUpload size={16} />
              <span>{heroImageFile ? heroImageFile.name : "Change Hero Image"}</span>
              <input
                type="file"
                accept="image/*,.webp"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) {
                    setHeroImageFile(f);
                    setForm((prev) => ({ ...prev, heroImage: URL.createObjectURL(f) }));
                  }
                  e.target.value = "";
                }}
              />
            </label>
          </div>
        </div>
        <div className="auth-field">
          <label htmlFor="ws-sub">Hero Subtitle</label>
          <input
            id="ws-sub"
            type="text"
            value={form.heroSubtitle}
            onChange={(e) => setForm({ ...form, heroSubtitle: e.target.value })}
          />
        </div>

        <div className="admin-sub-section">
          <h3>Contact Information</h3>
          <div className="admin-form-grid-3">
            <div className="auth-field">
              <label htmlFor="ws-phone">Phone Number</label>
              <input
                id="ws-phone"
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>
            <div className="auth-field">
              <label htmlFor="ws-email">Support Email</label>
              <input
                id="ws-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div className="auth-field">
              <label htmlFor="ws-addr">Address</label>
              <input
                id="ws-addr"
                type="text"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
              />
            </div>
          </div>
        </div>

        <div className="admin-sub-section">
          <h3>Social Media Links</h3>
          <div className="admin-form-grid-2">
            <div className="auth-field">
              <label htmlFor="ws-fb">Facebook URL</label>
              <input
                id="ws-fb"
                type="url"
                value={form.facebook}
                onChange={(e) => setForm({ ...form, facebook: e.target.value })}
              />
              <label className="admin-toggle-card" style={{ marginTop: 6 }}>
                <input
                  style={{width: '20px'}}
                  type="checkbox"
                  checked={form.showFacebook !== false}
                  onChange={(e) => setForm({ ...form, showFacebook: e.target.checked })}
                />
                <span>Show Facebook on site</span>
              </label>
            </div>
            <div className="auth-field">
              <label htmlFor="ws-ig">Instagram URL</label>
              <input
                id="ws-ig"
                type="url"
                value={form.instagram}
                onChange={(e) => setForm({ ...form, instagram: e.target.value })}
              />
              <label className="admin-toggle-card" style={{ marginTop: 6 }}>
                <input
                  style={{width: '20px'}}
                  type="checkbox"
                  checked={form.showInstagram !== false}
                  onChange={(e) => setForm({ ...form, showInstagram: e.target.checked })}
                />
                <span>Show Instagram on site</span>
              </label>
            </div>
            <div className="auth-field">
              <label htmlFor="ws-yt">YouTube URL</label>
              <input
                id="ws-yt"
                type="url"
                value={form.youtube}
                onChange={(e) => setForm({ ...form, youtube: e.target.value })}
              />
              <label className="admin-toggle-card" style={{ marginTop: 6 }}>
                <input
                  style={{width: '20px'}}
                  type="checkbox"
                  checked={form.showYoutube !== false}
                  onChange={(e) => setForm({ ...form, showYoutube: e.target.checked })}
                />
                <span>Show YouTube on site</span>
              </label>  
            </div>
            <div className="auth-field">
              <label htmlFor="ws-wa">WhatsApp Link</label>
              <input
                id="ws-wa"
                type="url"
                value={form.whatsapp}
                onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
              />
              <label className="admin-toggle-card" style={{ marginTop: 6 }}>
                <input
                  style={{width: '20px'}}
                  type="checkbox"
                  checked={form.showWhatsapp !== false}
                  onChange={(e) => setForm({ ...form, showWhatsapp: e.target.checked })}
                />
                <span>Show WhatsApp on site</span>
              </label>
            </div>
          </div>
        </div>

        <div className="admin-sub-section">
          <h3>Mega Menu</h3>
          <label className="admin-toggle-card" style={{ marginTop: 6 }}>
            <input
              style={{ width: "20px" }}
              type="checkbox"
              checked={form.showMegaMenuProducts !== false}
              onChange={(e) =>
                setForm({ ...form, showMegaMenuProducts: e.target.checked })
              }
            />
            <span>Show Featured Products in Mega Menu</span>
          </label>
        </div>

        <div className="admin-sub-section">
          <h3>Category Showcase Boxes (After Hero)</h3>
          <div className="admin-sizes-grid">
            {categoryBoxes.map((box, idx) => (
              <div key={idx} className="admin-size-row">
                <div className="admin-product-cell">
                  <img src={box.image} alt={box.title} className="admin-table-thumb" />
                  <strong>Box {idx + 1}</strong>
                </div>
                <label className="admin-file-drop">
                  <FiUpload size={14} />
                  <span>Change Image</span>
                  <input
                    type="file"
                    accept="image/*,.webp"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      setCategoryBoxFiles((prev) => ({ ...prev, [idx]: f }));
                      setCategoryBoxes((prev) =>
                        prev.map((item, i) =>
                          i === idx ? { ...item, image: URL.createObjectURL(f) } : item
                        )
                      );
                    }}
                  />
                </label>
                <input
                  type="text"
                  value={box.title}
                  onChange={(e) =>
                    setCategoryBoxes((prev) =>
                      prev.map((item, i) =>
                        i === idx ? { ...item, title: e.target.value } : item
                      )
                    )
                  }
                  placeholder="Box Title"
                />
                <input
                  type="text"
                  value={box.subtitle}
                  onChange={(e) =>
                    setCategoryBoxes((prev) =>
                      prev.map((item, i) =>
                        i === idx ? { ...item, subtitle: e.target.value } : item
                      )
                    )
                  }
                  placeholder="Subtitle"
                />
                <input
                  type="text"
                  value={box.linkText}
                  onChange={(e) =>
                    setCategoryBoxes((prev) =>
                      prev.map((item, i) =>
                        i === idx ? { ...item, linkText: e.target.value } : item
                      )
                    )
                  }
                  placeholder="Button / Link Text"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="admin-sub-section">
          <h3>Four Machines (Home Showcase)</h3>
          <div className="admin-sizes-grid">
            {machines.map((m, idx) => (
              <div key={idx} className="admin-size-row">
                <div className="admin-product-cell">
                  <img src={m.image} alt={m.name} className="admin-table-thumb" />
                  <strong>Machine {idx + 1}</strong>
                </div>
                <label className="admin-file-drop">
                  <FiUpload size={14} />
                  <span>Change Image</span>
                  <input
                    type="file"
                    accept="image/*,.webp"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) {
                        const url = URL.createObjectURL(f);
                        setMachineFiles((prev) => ({ ...prev, [idx]: f }));
                        setMachines((prev) =>
                          prev.map((x, i) => (i === idx ? { ...x, image: url } : x))
                        );
                      }
                    }}
                  />
                </label>
                <input
                  type="text"
                  placeholder="Name"
                  value={m.name}
                  onChange={(e) =>
                    setMachines((prev) =>
                      prev.map((x, i) => (i === idx ? { ...x, name: e.target.value } : x))
                    )
                  }
                />
                <input
                  type="text"
                  placeholder="Sub Name / Finish"
                  value={m.subName}
                  onChange={(e) =>
                    setMachines((prev) =>
                      prev.map((x, i) => (i === idx ? { ...x, subName: e.target.value } : x))
                    )
                  }
                />
                <div className="admin-custom-size-inputs">
                  <input
                    type="text"
                    placeholder="Price (AED)"
                    value={m.price}
                    onChange={(e) =>
                      setMachines((prev) =>
                        prev.map((x, i) => (i === idx ? { ...x, price: e.target.value } : x))
                      )
                    }
                  />
                  <input
                    type="text"
                    placeholder="Product ID / Slug"
                    value={m.productId}
                    onChange={(e) =>
                      setMachines((prev) =>
                        prev.map((x, i) =>
                          i === idx ? { ...x, productId: e.target.value } : x
                        )
                      )
                    }
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <button type="submit" disabled={saving} className="auth-submit-btn admin-save-product-btn">
          {saving ? "Saving..." : "Save Website Settings"}
        </button>
      </form>
    </AdminShell>
  );
}
