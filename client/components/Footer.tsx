import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              
              <h3 className="text-xl font-bold">Triple 7 Autoworks</h3>
            </div>
            <p className="text-sm opacity-90">
              Profesional dalam menangani segala kebutuhan perbaikan dan restorasi
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2 items-start">
                <MapPin className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <span>Jl. Kolonel Sugiono, Duren Sawit, Kec. Duren Sawit, Kota Jakarta Timur, Daerah Khusus Ibukota Jakarta 13440</span>
              </li>
              <li className="flex gap-2 items-center">
                <Phone className="h-5 w-5" />
                <a href="http://wa.me/6281211739098?text=Halo%20Triple%207%20Works%2C%20saya%20ingin%20konsultasi%20mengenai%20layanan%20perbaikan%20mobil." className="hover:opacity-100 opacity-90 transition-opacity">
                  (+62) 81211739098
                </a>
              </li>
              <li className="flex gap-2 items-center">
                <Mail className="h-5 w-5" />
                <a href="mailto:info@triple7works.com" className="hover:opacity-100 opacity-90 transition-opacity">
                  info@triple7works.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 pt-8 border-t border-primary-foreground/20 text-center text-sm opacity-90">
          <p>&copy; 2025 Triple 7 Autoworks. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
