import { User, Instagram, Facebook, Youtube, ExternalLink, Music2 } from 'lucide-react';
import myPic from '../images/mypic.jpg';
import spotifyIcon from '../images/spotifyicon.png';
import appleMusicIcon from '../images/applemusicicon.png';
import deezerIcon from '../images/deezericon.png';
import amazonMusicIcon from '../images/amazonmusicicon.png';
import tidalIcon from '../images/tidaliconn.png';

const socialLinks = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/saskreet_bhattarai/',
    icon: Instagram,
    isImage: false,
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/saskreetbhattarai62',
    icon: Facebook,
    isImage: false,
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@saskreet0819',
    icon: Youtube,
    isImage: false,
  },
  {
    name: 'Spotify',
    href: 'https://open.spotify.com/artist/0N6PzA1JDPuDBXQwPEzFNR',
    icon: spotifyIcon,
    isImage: true,
  },
  {
    name: 'Apple Music',
    href: 'https://music.apple.com/np/artist/saskreet/1686371319',
    icon: appleMusicIcon,
    isImage: true,
  },
  {
    name: 'Deezer',
    href: 'https://www.deezer.com/sv/artist/212446347',
    icon: deezerIcon,
    isImage: true,
  },
  {
    name: 'Boomplay',
    href: 'https://www.boomplay.com/artists/69431400',
    icon: Music2,
    isImage: false,
  },
  {
    name: 'Amazon Music',
    href: 'https://music.amazon.in/artists/B0C4B145BM/saskreet',
    icon: amazonMusicIcon,
    isImage: true,
  },
  {
    name: 'Tidal',
    href: 'https://tidal.com/artist/39209064',
    icon: tidalIcon,
    isImage: true,
  },
  {
    name: 'Audiomack',
    href: 'https://audiomack.com/saskreet',
    icon: ExternalLink,
    isImage: false,
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 px-4 bg-gradient-to-b from-white via-[#f7f5f2] to-rose-50">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <User size={32} className="text-rose-500" />
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900">About</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-square rounded-xl overflow-hidden border-4 border-rose-400 shadow-xl shadow-rose-100/70">
              <img
                src={myPic}
                alt="Saskreet"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-rose-200 rounded-xl -z-10"></div>
          </div>

          <div className="space-y-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              Saskrit Bhattarai aka Saskreet is a Nepali artist, rapper, songwriter, producer, and freestyler who has been shaping the music scene since 2016. Known for blending raw lyricism with authentic storytelling, Saskreet's music explores life, struggles, ambition, and the pulse of the streets. From freestyling with friends to producing full-length tracks, he has carved a distinct space in Nepali hip-hop.
            </p>
            <div className="pt-4">
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 bg-rose-100 text-rose-600 rounded-full text-sm">Hip Hop</span>
                <span className="px-4 py-2 bg-rose-100 text-rose-600 rounded-full text-sm">Rap</span>
                <span className="px-4 py-2 bg-rose-100 text-rose-600 rounded-full text-sm">Trap</span>
                <span className="px-4 py-2 bg-rose-100 text-rose-600 rounded-full text-sm">Urban</span>
              </div>
            </div>
            <div className="pt-6">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Connect & Stream</h3>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((link) => {
                  const IconComponent = link.isImage ? null : link.icon;
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-rose-100 text-rose-600 hover:bg-rose-200 transition-colors shadow-sm"
                      aria-label={link.name}
                      title={link.name}
                    >
                      {link.isImage ? (
                        <img
                          src={link.icon}
                          alt={link.name}
                          className="h-6 w-6 object-contain"
                          loading="lazy"
                        />
                      ) : (
                        IconComponent && <IconComponent size={24} />
                      )}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
