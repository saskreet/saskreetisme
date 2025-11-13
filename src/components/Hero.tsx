import { useState } from 'react';
import { ChevronDown, X, ExternalLink, Music2 } from 'lucide-react';
import spotifyIcon from '../images/spotifyicon.png';
import appleMusicIcon from '../images/applemusicicon.png';
import deezerIcon from '../images/deezericon.png';
import amazonMusicIcon from '../images/amazonmusicicon.png';
import tidalIcon from '../images/tidaliconn.png';
import youtubeIcon from '../images/youtubeicon.png';
import youtubeMusicIcon from '../images/youtubemusicicon.png';

const streamingPlatforms = [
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
    name: 'YouTube Music',
    href: 'https://www.youtube.com/@saskreet0819',
    icon: youtubeMusicIcon,
    isImage: true,
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@saskreet0819',
    icon: youtubeIcon,
    isImage: true,
  },
  {
    name: 'Deezer',
    href: 'https://www.deezer.com/sv/artist/212446347',
    icon: deezerIcon,
    isImage: true,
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
    name: 'Boomplay',
    href: 'https://www.boomplay.com/artists/69431400',
    icon: Music2,
    isImage: false,
  },
  {
    name: 'Audiomack',
    href: 'https://audiomack.com/saskreet',
    icon: ExternalLink,
    isImage: false,
  },
];

export default function Hero() {
  const [showPlatformModal, setShowPlatformModal] = useState(false);

  const scrollToMusic = () => {
    const element = document.getElementById('music');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleListenNow = () => {
    setShowPlatformModal(true);
  };

  const handleCloseModal = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      setShowPlatformModal(false);
    }
  };

  return (
    <>
      <section id="home" className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-[#f7f5f2] via-white to-rose-50">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1047442/pexels-photo-1047442.jpeg')] bg-cover bg-center opacity-20 mix-blend-multiply"></div>

        <div className="relative z-10 text-center px-4">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight text-slate-900">
            SASKREET
          </h1>
          <p className="text-xl md:text-2xl text-slate-700 mb-8 max-w-2xl mx-auto">
            Artist. Rapper. Visionary.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={handleListenNow} className="px-8 py-3 bg-rose-500 text-white hover:bg-rose-600 transition-colors rounded-full font-semibold shadow-md shadow-rose-200/70">
              Listen Now
            </button>
            <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="px-8 py-3 border-2 border-rose-200 text-rose-600 hover:bg-rose-100 transition-colors rounded-full font-semibold">
              Get in Touch
            </button>
          </div>
        </div>

        <button onClick={scrollToMusic} className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce text-rose-500">
          <ChevronDown size={32} />
        </button>
      </section>

      {showPlatformModal && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={handleCloseModal}
        >
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6 md:p-8 relative border border-rose-100">
            <button
              onClick={() => setShowPlatformModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
              aria-label="Close"
            >
              <X size={24} />
            </button>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6 text-center">
              Choose Your Streaming Platform
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {streamingPlatforms.map((platform) => {
                const IconComponent = platform.isImage ? null : (platform.icon as typeof Music2);
                return (
                  <a
                    key={platform.name}
                    href={platform.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setShowPlatformModal(false)}
                    className="flex flex-col items-center justify-center p-4 rounded-xl border-2 border-rose-100 bg-white hover:border-rose-400 hover:bg-rose-50 transition-all shadow-sm hover:shadow-md"
                  >
                    {platform.isImage ? (
                      <img
                        src={platform.icon as string}
                        alt={platform.name}
                        className="h-10 w-10 object-contain mb-2"
                        loading="lazy"
                      />
                    ) : (
                      IconComponent && <IconComponent size={40} className="mb-2 text-rose-600" />
                    )}
                    <span className="text-sm font-medium text-slate-700 text-center">{platform.name}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
