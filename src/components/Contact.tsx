import { Mail, Instagram, Youtube, Facebook, Music2, Apple } from 'lucide-react';

const socialLinks = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/saskreet_bhattarai/',
    icon: Instagram,
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/saskreetbhattarai62',
    icon: Facebook,
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@saskreet0819',
    icon: Youtube,
  },
  {
    name: 'Spotify',
    href: 'https://open.spotify.com/artist/0N6PzA1JDPuDBXQwPEzFNR',
    icon: Music2,
  },
  {
    name: 'Apple Music',
    href: 'https://music.apple.com/us/artist/saskreet/1686371319',
    icon: Apple,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4 bg-gradient-to-b from-[#f7f5f2] via-white to-rose-50">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <Mail size={32} className="text-rose-500" />
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900">Contact</h2>
        </div>

        <div className="bg-white/90 rounded-3xl p-8 md:p-12 border border-rose-100 shadow-xl shadow-rose-200/40 backdrop-blur">
          <p className="text-xl text-slate-700 mb-8 text-center">
            Let's connect. For bookings, collaborations, or inquiries.
          </p>

          <div className="flex flex-wrap justify-center gap-5 mb-8">
            {socialLinks.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 rounded-full bg-rose-100 text-rose-600 hover:bg-rose-200 transition-colors flex items-center justify-center shadow-sm"
                aria-label={name}
                title={name}
              >
                <Icon size={24} />
              </a>
            ))}
          </div>

          <div className="text-center">
            <a
              href="mailto:booking@saskreet.com"
              className="inline-flex items-center gap-2 px-8 py-3 bg-rose-500 hover:bg-rose-600 transition-colors rounded-full font-semibold text-lg text-white shadow-md shadow-rose-200/80"
            >
              <Mail size={20} />
              saskreetking@gmail.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
