interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleNav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#0B2545] text-[#F3ECE1] border-t border-[#1A3A63]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          <div className="md:col-span-5 space-y-4">
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="font-display text-2xl font-semibold tracking-tight text-white inline-block"
            >
              TRAVELGO
            </a>
            <p className="text-sm text-[#D6C7B2] leading-relaxed max-w-md">
              O‘zbekiston va dunyoning 100 dan ortiq saralangan sayohat yo‘nalishlari,
              mehmonxonalari hamda mualliflik turlarini kashf etish platformasi.
            </p>
            <p className="text-xs text-[#B8C4D4] leading-relaxed max-w-md pt-1">
              Eslatma: Saytdagi barcha bandlov shakllari demo rejimida ishlaydi.
              Haqiqiy chipta rasmiylashtirish yoki onlayn to‘lov amalga oshirilmaydi.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#D6C7B2]">
              Bo‘limlar
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleNav(e, '/')}
                  className="text-white/85 hover:text-white transition-colors"
                >
                  Bosh sahifa
                </a>
              </li>
              <li>
                <a
                  href="/yonalishlar"
                  onClick={(e) => handleNav(e, '/yonalishlar')}
                  className="text-white/85 hover:text-white transition-colors"
                >
                  Barcha yo‘nalishlar
                </a>
              </li>
              <li>
                <a
                  href="/mehmonxonalar"
                  onClick={(e) => handleNav(e, '/mehmonxonalar')}
                  className="text-white/85 hover:text-white transition-colors"
                >
                  Mehmonxonalar katalogi
                </a>
              </li>
              <li>
                <a
                  href="/turlar"
                  onClick={(e) => handleNav(e, '/turlar')}
                  className="text-white/85 hover:text-white transition-colors"
                >
                  Tayyor tur paketlari
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#D6C7B2]">
              Xizmat va Aloqa
            </h3>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li>
                <a
                  href="/bron"
                  onClick={(e) => handleNav(e, '/bron')}
                  className="hover:text-white transition-colors"
                >
                  Demo bron qilish va xulosa
                </a>
              </li>
              <li>
                <a
                  href="/aloqa"
                  onClick={(e) => handleNav(e, '/aloqa')}
                  className="hover:text-white transition-colors"
                >
                  Bog‘lanish va maslahat
                </a>
              </li>
              <li className="text-[#D6C7B2]">Toshkent sh., Amir Temur shoh ko‘chasi, 108</li>
              <li className="tabular-nums text-[#D6C7B2]">+998 71 200 45 90 · info@travelgo.uz</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#B8C4D4]">
          <p>© {new Date().getFullYear()} TRAVELGO. Barcha huquqlar himoyalangan.</p>
          <p>O‘zbekiston · Xalqaro sayohat katalogi (Demo platforma)</p>
        </div>
      </div>
    </footer>
  );
}
