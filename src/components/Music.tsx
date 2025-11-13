import { Music as MusicIcon, Play } from 'lucide-react';
import beautyCover from '../images/beautycoverart.png';
import calmFireCover from '../images/calmfirecoverart.png';
import eyesAcrossTimeCover from '../images/eyesacrosstimecoverart.png';
import glowCover from '../images/glowcoverart.png';
import happyBirthdayMyLoveCover from '../images/happybirthdaymylovecoverart.png';
import herCover from '../images/hercoverart.png';
import perfectionCover from '../images/perfectioncoverart.png';
import switchCover from '../images/switchcoverart.png';
import warmTouchCover from '../images/warmtouchcoverart.png';
import amazonMusicIcon from '../images/amazonmusicicon.png';
import appleMusicIcon from '../images/applemusicicon.png';
import deezerIcon from '../images/deezericon.png';
import spotifyIcon from '../images/spotifyicon.png';
import tidalIcon from '../images/tidaliconn.png';
import youtubeIcon from '../images/youtubeicon.png';
import youtubeMusicIcon from '../images/youtubemusicicon.png';

type PlatformLink = {
  name: string;
  url: string;
};

type Single = {
  title: string;
  cover: string;
  highlight?: PlatformLink;
  links: PlatformLink[];
};

type Track = {
  title: string;
  links: PlatformLink[];
};

type Release = {
  title: string;
  cover: string;
  releaseLinks: PlatformLink[];
  tracks?: Track[];
};

const singles: Single[] = [
  {
    title: 'Saskreet - Switch',
    cover: switchCover,
    highlight: {
      name: 'YouTube',
      url: 'https://youtu.be/2NJV7rMQQG8',
    },
    links: [
      { name: 'YouTube', url: 'https://youtu.be/2NJV7rMQQG8' },
      { name: 'Spotify', url: 'https://open.spotify.com/track/1TJCF2V4T5J8x9WoaIMCG5' },
      { name: 'Apple Music', url: 'https://music.apple.com/np/song/switch/1821228072' },
      { name: 'YouTube Music', url: 'https://music.youtube.com/watch?v=smYuaIIxSJo' },
      { name: 'Tidal', url: 'https://tidal.com/album/442541963/u' },
      { name: 'Deezer', url: 'https://link.deezer.com/s/31AOOdHecBeac3RZEqdKd' },
      {
        name: 'Amazon Music',
        url: 'https://music.amazon.in/albums/B0FDHYD1F9?marketplaceId=A21TJRUUN4KGV&musicTerritory=IN&ref=dm_sh_ESLKOyk6AvUKgPX9bxVcsPgJF',
      },
    ],
  },
  {
    title: 'Saskreet - Perfection',
    cover: perfectionCover,
    highlight: {
      name: 'YouTube',
      url: 'https://youtu.be/wAwX3pTYLbA',
    },
    links: [
      { name: 'YouTube', url: 'https://youtu.be/wAwX3pTYLbA' },
      { name: 'Spotify', url: 'https://open.spotify.com/track/2M9ikZv19l3fkoRrBDEtvL' },
      { name: 'Apple Music', url: 'https://music.apple.com/np/album/perfection-single/1821229943' },
      { name: 'YouTube Music', url: 'https://music.youtube.com/watch?v=wAwX3pTYLbA' },
      { name: 'Tidal', url: 'https://tidal.com/album/442541994/u' },
      { name: 'Deezer', url: 'https://link.deezer.com/s/31APpOtrvJUuKbOTZrVMp' },
      {
        name: 'Amazon Music',
        url: 'https://amazon.com/music/player/albums/B0FDJC2QS1?marketplaceId=ATVPDKIKX0DER&musicTerritory=US&ref=dm_sh_Ii8bUlfh8GdeCqup0xM3K3Cew',
      },
    ],
  },
  {
    title: 'Saskreet - Her',
    cover: herCover,
    highlight: {
      name: 'YouTube',
      url: 'https://youtu.be/12yLYYIoecA',
    },
    links: [
      { name: 'YouTube', url: 'https://youtu.be/12yLYYIoecA' },
      { name: 'Spotify', url: 'https://open.spotify.com/track/1pD9IgRgeWEEH0pqxhQASD' },
      { name: 'Apple Music', url: 'https://music.apple.com/np/album/her-single/1822563968' },
      { name: 'YouTube Music', url: 'https://music.youtube.com/watch?v=12yLYYIoecA' },
      { name: 'Tidal', url: 'https://tidal.com/album/444025876/u' },
      { name: 'Deezer', url: 'https://link.deezer.com/s/31APrWNFaYJAEAU6Vltnw' },
    ],
  },
  {
    title: 'Saskreet - Beauty',
    cover: beautyCover,
    highlight: {
      name: 'YouTube',
      url: 'https://youtu.be/Vpy6pdUDKTU',
    },
    links: [
      { name: 'YouTube', url: 'https://youtu.be/Vpy6pdUDKTU' },
      { name: 'Spotify', url: 'https://open.spotify.com/track/681IVHIi1Bk4iUXGomJbQN' },
      { name: 'Apple Music', url: 'https://music.apple.com/np/album/beauty-single/1823652066' },
      { name: 'YouTube Music', url: 'https://music.youtube.com/watch?v=Vpy6pdUDKTU' },
      { name: 'Tidal', url: 'https://tidal.com/track/442541987/u' },
      { name: 'Deezer', url: 'https://link.deezer.com/s/31APEMCGoiErQ2dCtx6Id' },
      {
        name: 'Amazon Music',
        url: 'https://amazon.com/music/player/albums/B0FDHD7K9Q?marketplaceId=ATVPDKIKX0DER&musicTerritory=US&ref=dm_sh_C7NiTvEVvDuofg21XvRA4FE2n',
      },
    ],
  },
  {
    title: 'Saskreet - Warm Touch',
    cover: warmTouchCover,
    highlight: {
      name: 'YouTube',
      url: 'https://youtu.be/kvIaTzKJNco',
    },
    links: [
      { name: 'YouTube', url: 'https://youtu.be/kvIaTzKJNco' },
      { name: 'YouTube Music', url: 'https://music.youtube.com/watch?v=kvIaTzKJNco' },
      { name: 'Spotify', url: 'https://open.spotify.com/track/5zL1vSzvQmfBvLwJFHx6cR' },
      { name: 'Apple Music', url: 'https://music.apple.com/us/album/warm-touch-single/1820131514' },
      {
        name: 'Amazon Music',
        url: 'https://amazon.com/music/player/albums/B0FCXZPDV2?marketplaceId=ATVPDKIKX0DER&musicTerritory=US&ref=dm_sh_3dcs7M5LurqYQeJA5WrrZKyV3',
      },
      { name: 'Deezer', url: 'https://link.deezer.com/s/31APJ5wIbEMCCWbVwM4Fp' },
      { name: 'Tidal', url: 'https://tidal.com/album/441650421/u' },
    ],
  },
];

const releases: Release[] = [
  {
    title: 'Eyes Across Time EP',
    cover: eyesAcrossTimeCover,
    releaseLinks: [
      { name: 'Spotify', url: 'https://open.spotify.com/album/33lXT1xBMmhqLerXCGoLpl' },
      {
        name: 'YouTube Music',
        url: 'https://music.youtube.com/playlist?list=OLAK5uy_luDBA9YktrR8FgmPzVJtzNZ8YNVaRxXv0&si=q5kUyRMStOX04LeW',
      },
      { name: 'Apple Music', url: 'https://music.apple.com/np/album/eyes-across-time-single/1821227996' },
      { name: 'Deezer', url: 'https://link.deezer.com/s/31AOWRSM2ofcCbWCma6fH' },
      { name: 'Tidal', url: 'https://tidal.com/album/442542044/u' },
      {
        name: 'Amazon Music',
        url: 'https://music.amazon.in/albums/B0FDHVFR6C?marketplaceId=A21TJRUUN4KGV&musicTerritory=IN&ref=dm_sh_WOhmf2kGAb9GYy71fAPblqeUX',
      },
    ],
    tracks: [
      {
        title: 'Miles Apart',
        links: [
          { name: 'YouTube', url: 'https://youtu.be/qm6aKnc323s' },
          { name: 'Spotify', url: 'https://open.spotify.com/track/7KVTshstNJYad6bzuK4avx' },
          { name: 'Apple Music', url: 'https://music.apple.com/np/song/miles-apart/1821227998' },
          { name: 'YouTube Music', url: 'https://music.youtube.com/watch?v=qm6aKnc323s' },
          { name: 'Tidal', url: 'https://tidal.com/track/442542045/u' },
          { name: 'Deezer', url: 'https://link.deezer.com/s/31AOXN9ugZd1OlR49sQnQ' },
          {
            name: 'Amazon Music (US)',
            url: 'https://amazon.com/music/player/tracks/B0FDHW8F8P?marketplaceId=ATVPDKIKX0DER&musicTerritory=US&ref=dm_sh_B0o2StoEantxfQFAXGIjx6lfQ',
          },
          {
            name: 'Amazon Music (IN)',
            url: 'https://music.amazon.in/tracks/B0FDHW8F8P?marketplaceId=A21TJRUUN4KGV&musicTerritory=IN&ref=dm_sh_MQ8hreBaOv5T4nK6vBh17iSDz',
          },
        ],
      },
      {
        title: 'In Her Eyes',
        links: [
          { name: 'YouTube', url: 'https://youtu.be/ZSUpuUl4z2Y' },
          { name: 'Spotify', url: 'https://open.spotify.com/track/0DIzj35qnx6yqP8UX689W5' },
          { name: 'Apple Music', url: 'https://music.apple.com/np/song/in-her-eyes/1821227999' },
          { name: 'YouTube Music', url: 'https://music.youtube.com/watch?v=ZSUpuUl4z2Y' },
          { name: 'Tidal', url: 'https://tidal.com/track/442542046/u' },
          { name: 'Deezer', url: 'https://link.deezer.com/s/31AOXYv64AXbbBrbe5Mvz' },
          {
            name: 'Amazon Music (US)',
            url: 'https://amazon.com/music/player/tracks/B0FDJBW2NL?marketplaceId=ATVPDKIKX0DER&musicTerritory=US&ref=dm_sh_7RFuJrxXNQdzKqPCIS4iX4bfi',
          },
          {
            name: 'Amazon Music (IN)',
            url: 'https://music.amazon.in/tracks/B0FDJBW2NL?marketplaceId=A21TJRUUN4KGV&musicTerritory=IN&ref=dm_sh_137eTISiMkiBhCsbdgsiwqzXB',
          },
        ],
      },
      {
        title: 'Unspoken Words',
        links: [
          { name: 'YouTube', url: 'https://youtu.be/2EUkM8C173U' },
          { name: 'Spotify', url: 'https://open.spotify.com/track/33VM8EoT7zJLrOqmBzYynZ' },
          { name: 'Apple Music', url: 'https://music.apple.com/np/song/unspoken-words/1821228001' },
          { name: 'YouTube Music', url: 'https://music.youtube.com/watch?v=2EUkM8C173U' },
          { name: 'Tidal', url: 'https://tidal.com/track/442542047/u' },
          { name: 'Deezer', url: 'https://link.deezer.com/s/31AOYfAZNZfIQNSHw6vsK' },
          {
            name: 'Amazon Music (IN)',
            url: 'https://music.amazon.in/tracks/B0FDHWD4G2?marketplaceId=A21TJRUUN4KGV&musicTerritory=IN&ref=dm_sh_uPcU573lFK07O6EkFG4evSEhX',
          },
          {
            name: 'Amazon Music (US)',
            url: 'https://amazon.com/music/player/tracks/B0FDHWD4G2?marketplaceId=ATVPDKIKX0DER&musicTerritory=US&ref=dm_sh_UDipo3z7gvO2XmpCpeAS95zRJ',
          },
        ],
      },
    ],
  },
  {
    title: 'Glow EP',
    cover: glowCover,
    releaseLinks: [
      { name: 'Apple Music', url: 'https://music.apple.com/np/album/glow-ep/1791796630' },
      { name: 'Tidal', url: 'https://tidal.com/album/442480542/u' },
      { name: 'Spotify', url: 'https://open.spotify.com/album/47zo9jJcDw4At5Ln2Duiz3' },
      {
        name: 'YouTube Music',
        url: 'https://music.youtube.com/playlist?list=OLAK5uy_kN6dJD0VZNn92zm3lwqK8yOlFj4iZAbjA&si=U8bIf_CAWSmopbZh',
      },
    ],
    tracks: [
      {
        title: 'Midnight Reflections',
        links: [
          { name: 'YouTube', url: 'https://youtu.be/gNaP9UphvDY' },
          { name: 'YouTube Music', url: 'https://music.youtube.com/watch?v=gNaP9UphvDY' },
          { name: 'Spotify', url: 'https://open.spotify.com/track/3bBent5aynvAHUEHCWLs5j' },
          { name: 'Apple Music', url: 'https://music.apple.com/np/song/midnight-reflections/1791796633' },
          {
            name: 'Amazon Music (IN)',
            url: 'https://music.amazon.in/tracks/B0FDJ3W5DZ?marketplaceId=A21TJRUUN4KGV&musicTerritory=IN&ref=dm_sh_2kATzlsXfVvsgwc8L02K8GqgM',
          },
        
          { name: 'Deezer', url: 'https://link.deezer.com/s/31APUdFvdic24LFa592Ir' },
          { name: 'Tidal', url: 'https://tidal.com/track/442480552/u' },
        ],
      },
      {
        title: 'Lazy Sunsets',
        links: [
          { name: 'YouTube', url: 'https://youtu.be/i1i6CJHKMzk' },
          { name: 'YouTube Music', url: 'https://music.youtube.com/watch?v=i1i6CJHKMzk' },
          { name: 'Spotify', url: 'https://open.spotify.com/track/528e0x7W2By80O8t76YFag' },
          { name: 'Apple Music', url: 'https://music.apple.com/np/song/lazy-sunsets/1791796638' },
          {
            name: 'Amazon Music (IN)',
            url: 'https://music.amazon.in/tracks/B0FDJ4J7NV?marketplaceId=A21TJRUUN4KGV&musicTerritory=IN&ref=dm_sh_JdY2kJLBlf1rpx0eHhMqQhhud',
          },
          { name: 'Deezer', url: 'https://link.deezer.com/s/31APW1oft6SXQEIEaseFr' },
          { name: 'Tidal', url: 'https://tidal.com/track/442480553/u' },
        ],
      },
      {
        title: 'Waves of Thought',
        links: [
          { name: 'YouTube', url: 'https://youtu.be/cRBgj5u_YzM' },
          { name: 'YouTube Music', url: 'https://music.youtube.com/watch?v=cRBgj5u_YzM' },
          { name: 'Spotify', url: 'https://open.spotify.com/track/0AJJg6KjudPid5ktu7o62x' },
          { name: 'Apple Music', url: 'https://music.apple.com/np/song/waves-of-thought/1791796939' },
          {
            name: 'Amazon Music (IN)',
            url: 'https://music.amazon.in/tracks/B0FDJ6C5FQ?marketplaceId=A21TJRUUN4KGV&musicTerritory=IN&ref=dm_sh_ywm0UhQi9O62RBnQOXxMOqYgd',
          },
          { name: 'Deezer', url: 'https://link.deezer.com/s/31APWdPZJcNDZEWcEHWvB' },
          { name: 'Tidal', url: 'https://tidal.com/track/442480555/u' },
        ],
      },
      {
        title: 'Clouded Mind',
        links: [
          { name: 'YouTube', url: 'https://youtu.be/vj0hHBP6Wwc' },
          { name: 'YouTube Music', url: 'https://music.youtube.com/watch?v=vj0hHBP6Wwc' },
          { name: 'Spotify', url: 'https://open.spotify.com/track/0AJJg6KjudPid5ktu7o62x' },
          { name: 'Apple Music', url: 'https://music.apple.com/np/song/clouded-mind/1791796947' },
          {
            name: 'Amazon Music (IN)',
            url: 'https://music.amazon.in/tracks/B0FDJ1RT9H?marketplaceId=A21TJRUUN4KGV&musicTerritory=IN&ref=dm_sh_eHwLuEYJUAVrRbvrd9UsKx8G5',
          },
          { name: 'Deezer', url: 'https://link.deezer.com/s/31APWmQWTiNLz51U8juag' },
          { name: 'Tidal', url: 'https://tidal.com/track/442480556/u' },
        ],
      },
      {
        title: 'Night Drift',
        links: [
          { name: 'YouTube', url: 'https://youtu.be/WyLx7JfAl14' },
          { name: 'YouTube Music', url: 'https://music.youtube.com/watch?v=WyLx7JfAl14' },
          { name: 'Spotify', url: 'https://open.spotify.com/track/2wZ4zGk6OEjqdlfQOU3RLu' },
          { name: 'Apple Music', url: 'https://music.apple.com/np/song/night-drift/1791796948' },
          {
            name: 'Amazon Music (IN)',
            url: 'https://music.amazon.in/tracks/B0FDHHTB9L?marketplaceId=A21TJRUUN4KGV&musicTerritory=IN&ref=dm_sh_EQrlIvbErtx0b9yBRL6rLCNya',
          },
          { name: 'Deezer', url: 'https://link.deezer.com/s/31APWvyNjojfY7kyvfauv' },
          { name: 'Tidal', url: 'https://tidal.com/track/442480558/u' },
        ],
      },
    ],
  },
  {
    title: 'Calm Fire EP',
    cover: calmFireCover,
    releaseLinks: [
      { name: 'Apple Music', url: 'https://music.apple.com/np/album/calm-fire-ep/1819542830' },
      {
        name: 'YouTube Music',
        url: 'https://music.youtube.com/playlist?list=OLAK5uy_mCDzJkCb1hehsBjTCMgoCsH8DHbaTaxBs&si=SP3XpKRRHz1Kol3u',
      },
      { name: 'Tidal', url: 'https://tidal.com/album/441068156/u' },
      { name: 'Spotify', url: 'https://open.spotify.com/album/1NUq7sCvlF0rXThtQzsMrv' },
    ],
    tracks: [
      {
        title: 'Serene Horizon',
        links: [
          { name: 'YouTube', url: 'https://youtu.be/HVFxCm91qWo' },
          { name: 'YouTube Music', url: 'https://music.youtube.com/watch?v=Hsk19xf8zL0' },
          { name: 'Spotify', url: 'https://open.spotify.com/track/3yydc9PPyQw5MAadYnEa12' },
          { name: 'Apple Music', url: 'https://music.apple.com/np/song/serene-horizon/1819542831' },
          {
            name: 'Amazon Music',
            url: 'https://music.amazon.in/albums/B0FCH293QS?marketplaceId=A21TJRUUN4KGV&musicTerritory=IN&ref=dm_sh_RtghhOg3biMr8x8Il1NLWhcJJ',
          },
          { name: 'Deezer', url: 'https://link.deezer.com/s/31APNx8S7ddMv6rozXALX' },
          { name: 'Tidal', url: 'https://tidal.com/track/441068157/u' },
        ],
      },
    ],
  },
  {
    title: 'Happy Birthday My Love EP',
    cover: happyBirthdayMyLoveCover,
    releaseLinks: [
      { name: 'Apple Music', url: 'https://music.apple.com/np/album/happy-birthday-my-love-ep/1823652384' },
      { name: 'Tidal', url: 'https://tidal.com/album/442542074/u' },
      { name: 'Spotify', url: 'https://open.spotify.com/album/1bdGEeuFgy6lCaWumfKWUT' },
      {
        name: 'YouTube Music',
        url: 'https://music.youtube.com/playlist?list=OLAK5uy_lnEE3oWgONmG9hUnovp58olKYQ5kWnSCM',
      },
    ],
  },
];

const getPlatformIcon = (name: string): string => {
  const normalized = name.toLowerCase();

  if (normalized.includes('youtube music')) {
    return youtubeMusicIcon;
  }

  if (normalized.includes('youtube')) {
    return youtubeIcon;
  }

  if (normalized.includes('spotify')) {
    return spotifyIcon;
  }

  if (normalized.includes('apple')) {
    return appleMusicIcon;
  }

  if (normalized.includes('tidal')) {
    return tidalIcon;
  }

  if (normalized.includes('deezer')) {
    return deezerIcon;
  }

  if (normalized.includes('amazon')) {
    return amazonMusicIcon;
  }

  if (normalized.includes('music')) {
    return spotifyIcon;
  }

  return spotifyIcon;
};

export default function Music() {
  return (
    <section id="music" className="py-20 px-4 bg-gradient-to-b from-white/80 via-[#f7f5f2] to-rose-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <MusicIcon size={32} className="text-rose-500" />
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900">Music</h2>
        </div>

        <div className="space-y-16">
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-slate-900">Latest Singles</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {singles.map((single) => (
                <div
                  key={single.title}
                  className="group overflow-hidden rounded-lg bg-white/80 border border-rose-100 shadow-lg shadow-rose-200/30 hover:border-rose-300 transition-all duration-300"
                >
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={single.cover}
                      alt={single.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    {single.highlight && (
                      <a
                        href={single.highlight.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute inset-0 flex items-center justify-center bg-slate-900/20 backdrop-blur-[2px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                        aria-label={`Play ${single.title} on ${single.highlight.name}`}
                      >
                        <div className="w-16 h-16 rounded-full bg-rose-500 flex items-center justify-center shadow-lg shadow-rose-200/60">
                  <Play size={24} fill="white" />
                </div>
                      </a>
                    )}
                  </div>
                  <div className="p-5 space-y-4">
                    <div>
                      <h4 className="text-lg font-semibold text-slate-900">{single.title}</h4>
                      <p className="text-sm text-slate-500">Single</p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {single.links.map((link) => (
                        <a
                          key={`${single.title}-${link.name}`}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-rose-100 bg-white/70 text-slate-700 hover:border-rose-400 hover:bg-rose-100 transition-colors shadow-sm"
                        >
                          <img
                            src={getPlatformIcon(link.name)}
                            alt=""
                            className="h-5 w-5 object-contain"
                            loading="lazy"
                          />
                          <span className="sr-only">{link.name}</span>
                        </a>
                      ))}
              </div>
              </div>
            </div>
          ))}
        </div>
          </div>

          <div className="space-y-12">
            {(() => {
              const compactEPs = releases.filter(r => r.title === 'Calm Fire EP' || r.title === 'Happy Birthday My Love EP');
              const regularEPs = releases.filter(r => r.title !== 'Calm Fire EP' && r.title !== 'Happy Birthday My Love EP');
              
              return (
                <>
                  {regularEPs.map((release) => (
                    <div
                      key={release.title}
                      className="rounded-xl border border-rose-100 bg-white/90 shadow-xl shadow-rose-200/40 backdrop-blur-sm"
                    >
                      <div className="grid gap-8 lg:grid-cols-[320px,1fr] p-6 md:p-8">
                        <div className="overflow-hidden rounded-lg border border-rose-100 aspect-square bg-white">
                          <img
                            src={release.cover}
                            alt={release.title}
                            className="h-full w-full object-cover"
                            loading="lazy"
                          />
                        </div>
                        <div className="space-y-6">
                          <div>
                            <h3 className="text-3xl font-semibold text-slate-900">{release.title}</h3>
                          </div>
                          <div className="flex flex-wrap gap-3">
                            {release.releaseLinks.map((link) => (
                              <a
                                key={`${release.title}-${link.name}`}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex h-11 w-11 items-center justify-center rounded-full bg-rose-100 text-rose-600 hover:bg-rose-200 transition-colors shadow-sm"
                              >
                                <img
                                  src={getPlatformIcon(link.name)}
                                  alt=""
                                  className="h-6 w-6 object-contain"
                                  loading="lazy"
                                />
                                <span className="sr-only">{`${release.title} on ${link.name}`}</span>
                              </a>
                            ))}
                          </div>

                          {release.tracks?.length && (
                            <div className="space-y-4">
                              <h4 className="text-lg font-semibold text-slate-800">Tracklist</h4>
                              <div className={release.title === 'Glow EP' ? 'grid grid-cols-2 gap-3' : 'space-y-3'}>
                                {release.tracks.map((track) => (
                                  <div
                                    key={`${release.title}-${track.title}`}
                                    className="rounded-lg border border-rose-100 bg-white/70 p-4 shadow-sm"
                                  >
                                    <p className="font-medium text-slate-900">{track.title}</p>
                                    <div className="mt-3 flex flex-wrap gap-3">
                                      {track.links.map((link) => (
                                        <a
                                          key={`${release.title}-${track.title}-${link.name}`}
                                          href={link.url}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="flex h-9 w-9 items-center justify-center rounded-full border border-rose-100 bg-white/80 text-slate-700 hover:border-rose-400 hover:bg-rose-100 transition-colors"
                                        >
                                          <img
                                            src={getPlatformIcon(link.name)}
                                            alt=""
                                            className="h-4 w-4 object-contain"
                                            loading="lazy"
                                          />
                                          <span className="sr-only">{link.name}</span>
                                        </a>
                                      ))}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {compactEPs.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {compactEPs.map((compactRelease) => (
                        <div
                          key={compactRelease.title}
                          className="rounded-xl border border-rose-100 bg-white/90 shadow-xl shadow-rose-200/40 backdrop-blur-sm"
                        >
                          <div className="p-5 space-y-4">
                            <div className="overflow-hidden rounded-lg border border-rose-100 aspect-square bg-white max-w-[200px] mx-auto">
                              <img
                                src={compactRelease.cover}
                                alt={compactRelease.title}
                                className="h-full w-full object-cover"
                                loading="lazy"
                              />
                            </div>
                            <div className="space-y-4">
                              <div>
                                <h3 className="text-xl font-semibold text-slate-900 text-center">{compactRelease.title}</h3>
                              </div>
                              <div className="flex flex-wrap gap-2 justify-center">
                                {compactRelease.releaseLinks.map((link) => (
                                  <a
                                    key={`${compactRelease.title}-${link.name}`}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-100 text-rose-600 hover:bg-rose-200 transition-colors shadow-sm"
                                  >
                                    <img
                                      src={getPlatformIcon(link.name)}
                                      alt=""
                                      className="h-5 w-5 object-contain"
                                      loading="lazy"
                                    />
                                    <span className="sr-only">{`${compactRelease.title} on ${link.name}`}</span>
                                  </a>
                                ))}
                              </div>
                              {compactRelease.tracks?.length && (
                                <div className="space-y-3">
                                  <h4 className="text-base font-semibold text-slate-800 text-center">Tracklist</h4>
                                  <div className="space-y-2">
                                    {compactRelease.tracks.map((track) => (
                                      <div
                                        key={`${compactRelease.title}-${track.title}`}
                                        className="rounded-lg border border-rose-100 bg-white/70 p-3 shadow-sm"
                                      >
                                        <p className="font-medium text-sm text-slate-900 text-center">{track.title}</p>
                                        <div className="mt-2 flex flex-wrap gap-2 justify-center">
                                          {track.links.map((link) => (
                                            <a
                                              key={`${compactRelease.title}-${track.title}-${link.name}`}
                                              href={link.url}
                                              target="_blank"
                                              rel="noopener noreferrer"
                                              className="flex h-8 w-8 items-center justify-center rounded-full border border-rose-100 bg-white/80 text-slate-700 hover:border-rose-400 hover:bg-rose-100 transition-colors"
                                            >
                                              <img
                                                src={getPlatformIcon(link.name)}
                                                alt=""
                                                className="h-3.5 w-3.5 object-contain"
                                                loading="lazy"
                                              />
                                              <span className="sr-only">{link.name}</span>
                                            </a>
                                          ))}
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              );
            })()}
          </div>
        </div>
      </div>
    </section>
  );
}
