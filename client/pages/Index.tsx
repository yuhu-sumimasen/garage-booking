import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Wrench, Paintbrush, Zap, ArrowRight, Star } from "lucide-react";

const projects = [
  { id: 1, title: "Project 1", before: "/before-1.png", after: "/after-1.png" },
  { id: 2, title: "Project 2", before: "/before-2.png", after: "/after-2.png" },
  { id: 3, title: "Project 3", before: "/before-3.png", after: "/after-3.png" },
  { id: 4, title: "Project 4", before: "/before-4.png", after: "/after-4.png" },
];

export default function Index() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    const res = await fetch(
      `https://api.baserow.io/api/database/rows/table/${import.meta.env.VITE_BASEROW_TABLE_ID}/`,
      {
        method: "POST",
        headers: {
          "Authorization": `Token ${import.meta.env.VITE_BASEROW_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          phone_number: formData.phone,
          service: formData.service,
          booking_date: formData.date,
          booking_time: formData.time,
          status: "NEW",
        }),
      }
    );

    if (!res.ok) {
      throw new Error("Failed to submit booking");
    }

    alert("Booking berhasil dikirim!");
    setFormData({
      name: "",
      phone: "",
      service: "",
      date: "",
      time: "",
    });
  } catch (err) {
    console.error(err);
    alert("Terjadi kesalahan, silakan coba lagi.");
  }
};


  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      {/* HERO */}
      <section className="relative bg-gradient-to-br from-primary via-blue-600 to-blue-700 pt-20 pb-28">
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold text-white mb-6">
            Ahlinya Perbaikan & Restorasi Body Mobil
          </h1>
          <p className="text-xl text-blue-100 mb-8">
            Profesional dan terpercaya sejak puluhan tahun
          </p>
          <a
            href="#contact"
            className="inline-flex items-center px-8 py-3 bg-white text-primary font-bold rounded-lg"
          >
            Booking Sekarang <ArrowRight className="ml-2" />
          </a>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">Layanan Kami</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Wrench className="h-8 w-8" />,
                title: "Perbaikan Tabrakan",
                desc: "Perbaikan menyeluruh akibat benturan",
              },
              {
                icon: <Paintbrush className="h-8 w-8" />,
                title: "Layanan Pengecatan",
                desc: "Pengecatan profesional & custom warna",
              },
              {
                icon: <Zap className="h-8 w-8" />,
                title: "Restorasi",
                desc: "Restorasi mobil klasik & premium",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-8 border shadow-sm hover:shadow-lg"
              >
                <div className="mb-4 text-primary">{item.icon}</div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">
            Sebelum & Sesudah
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {projects.map(p => (
              <div key={p.id} className="bg-white rounded-lg shadow">
                <img src={p.after} className="rounded-t-lg" />
                <div className="p-4 font-bold">{p.title}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">
            Testimoni Pelanggan
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {["Agus", "Putri", "Davina"].map(name => (
              <div key={name} className="bg-white p-8 rounded-lg shadow">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="italic mb-4">
                  "Pelayanan sangat memuaskan!"
                </p>
                <p className="font-bold">{name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT + BOOKING */}
      <section id="contact" className="py-24 bg-background">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">
            Booking & Konsultasi
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            {/* BOOKING FORM */}
            <form
              onSubmit={handleSubmit}
              className="bg-white p-8 rounded-xl border shadow-sm space-y-6"
            >
              <div>
                <label className="block font-medium mb-1">Nama</label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg px-4 py-2"
                />
              </div>

              <div>
                <label className="block font-medium mb-1">Nomor Telepon</label>
                <input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg px-4 py-2"
                />
              </div>

              <div>
                <label className="block font-medium mb-1">Layanan</label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg px-4 py-2"
                >
                  <option value="">Pilih layanan</option>
                  <option value="pengecatan">Layanan Pengecatan</option>
                  <option value="tabrakan">Perbaikan Tabrakan</option>
                  <option value="restorasi">Restorasi</option>
                </select>
              </div>

              <div>
                <label className="block font-medium mb-1">
                  Tanggal Kedatangan
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg px-4 py-2"
                />
              </div>

              <div>
                <label className="block font-medium mb-1">Jam Kedatangan</label>
                <select
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg px-4 py-2"
                >
                  <option value="">Pilih jam</option>
                  {Array.from({ length: 10 }, (_, i) => {
                    const h = 8 + i;
                    const t = `${h.toString().padStart(2, "0")}:00`;
                    return (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    );
                  })}
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-white py-3 rounded-lg font-bold"
              >
                Booking Sekarang
              </button>
            </form>

            {/* INFO */}
            <div className="space-y-6">
              <p>
                📍 Jl. Kolonel Sugiono, Duren Sawit, Jakarta Timur
              </p>
              <p>
                📞{" "}
                <a
                  href="http://wa.me/6281211739098"
                  className="text-primary font-semibold"
                >
                  (+62) 812-1173-9098
                </a>
              </p>
              <p>🕒 Buka Setiap Hari (08.00 – 17.00)</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
