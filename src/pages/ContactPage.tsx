import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';

export function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Individual tur tanlash');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Ismingizni kiriting.';
    }
    if (phone.replace(/\D/g, '').length < 9) {
      nextErrors.phone = 'To‘g‘ri telefon raqamini kiriting.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Elektron pochta manzilingiz noto‘g‘ri.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Xabaringiz kamida 10 ta belgidan iborat bo‘lsin.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <div className="space-y-3 border-b border-[#E6DCCB] pb-7 max-w-2xl">
        <p className="text-xs font-semibold tracking-wider text-[#134E8E]">
          Aloqa va maslahat
        </p>
        <h1
          className="font-display text-3xl sm:text-4xl font-semibold text-[#0B2545]"
          style={{ textWrap: 'balance' }}
        >
          Sayohat bo‘yicha biz bilan bog‘laning
        </h1>
        <p className="text-sm sm:text-base text-[#475569]">
          Yo‘nalish tanlash, mehmonxona sharoitlari yoki viza tartibi haqida
          savollaringiz bo‘lsa, murojaat qoldiring.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Office Info */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white border border-[#E6DCCB] rounded-xl p-6 space-y-5">
            <h2 className="font-display text-xl font-semibold text-[#0B2545]">
              Toshkent bosh ofisi
            </h2>

            <div className="space-y-4 text-sm text-[#3E4C5E]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#134E8E] shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-[#0B2545]">Manzil</div>
                  <div>
                    Toshkent sh., Yunusobod tumani, Amir Temur shoh ko‘chasi,
                    108-uy
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#134E8E] shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-[#0B2545]">Telefon</div>
                  <div className="tabular-nums">+998 71 200 45 90</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#134E8E] shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-[#0B2545]">
                    Elektron pochta
                  </div>
                  <div>info@travelgo.uz</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#134E8E] shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-[#0B2545]">Ish vaqti</div>
                  <div>Dushanba – Shanba: 09:00 – 19:00</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#F3ECE1] border border-[#D6C7B2] rounded-xl p-5 text-xs text-[#0B2545] leading-relaxed">
            Eslatma: Ushbu aloqa shakli demo muhitida ishlaydi va kiritilgan
            ma’lumotlar tashqi serverga yuborilmaydi.
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 bg-white border border-[#E6DCCB] rounded-xl p-6 sm:p-8">
          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <CheckCircle2 className="w-10 h-10 text-[#134E8E] mx-auto" />
              <h2 className="font-display text-2xl font-semibold text-[#0B2545]">
                Demo murojaatingiz qabul qilindi
              </h2>
              <p className="text-sm text-[#475569] max-w-md mx-auto">
                Rahmat, {name}! Tanlangan mavzu («{topic}») bo‘yicha demo
                so‘rovingiz shakllantirildi.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setMessage('');
                }}
                className="px-5 py-2.5 text-xs font-semibold text-white bg-[#0B2545] hover:bg-[#134E8E] rounded-lg transition-colors cursor-pointer"
              >
                Yangi xabar yozish
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <h2 className="font-display text-2xl font-semibold text-[#0B2545]">
                Xabar yuborish (Demo)
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#475569] mb-1.5"
                  >
                    Ismingiz
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Dilshod Alimov"
                    className="w-full h-11 px-3 text-sm text-[#0B2545] bg-[#FAF9F6] border border-[#E6DCCB] rounded-lg focus:outline-none focus:border-[#134E8E]"
                  />
                  {errors.name && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-medium text-[#475569] mb-1.5"
                  >
                    Telefon raqami
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full h-11 px-3 text-sm text-[#0B2545] bg-[#FAF9F6] border border-[#E6DCCB] rounded-lg tabular-nums focus:outline-none focus:border-[#134E8E]"
                  />
                  {errors.phone && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#475569] mb-1.5"
                  >
                    Elektron pochta
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="dilshod@example.uz"
                    className="w-full h-11 px-3 text-sm text-[#0B2545] bg-[#FAF9F6] border border-[#E6DCCB] rounded-lg focus:outline-none focus:border-[#134E8E]"
                  />
                  {errors.email && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-medium text-[#475569] mb-1.5"
                  >
                    Murojaat mavzusi
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full h-11 px-3 text-sm text-[#0B2545] bg-[#FAF9F6] border border-[#E6DCCB] rounded-lg cursor-pointer"
                  >
                    <option value="Individual tur tanlash">
                      Individual tur tanlash
                    </option>
                    <option value="Mehmonxona narxlari">
                      Mehmonxona narxlari
                    </option>
                    <option value="Viza va hujjatlar">Viza va hujjatlar</option>
                    <option value="Oilaviy sayohat">Oilaviy sayohat</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#475569] mb-1.5"
                >
                  Xabaringiz
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Qaysi davlat yoki sanalarga sayohat rejalashtirayotganingizni yozing..."
                  className="w-full p-3 text-sm text-[#0B2545] bg-[#FAF9F6] border border-[#E6DCCB] rounded-lg focus:outline-none focus:border-[#134E8E]"
                />
                {errors.message && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="px-6 py-3 text-sm font-semibold text-white bg-[#0B2545] hover:bg-[#134E8E] rounded-lg transition-colors cursor-pointer"
              >
                Xabarni yuborish
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
