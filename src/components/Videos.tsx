import { ExternalLink, Video as VideoIcon } from 'lucide-react';

type VideoItem = {
  title: string;
  youtubeId: string;
  description?: string;
};

const videos: VideoItem[] = [
  {
    title: 'Saskreet - Switch',
    youtubeId: '2NJV7rMQQG8',
    description: 'Official music video for Switch.',
  },
  {
    title: 'Saskreet - Perfection',
    youtubeId: 'wAwX3pTYLbA',
    description: 'Visualizer for Perfection.',
  },
  {
    title: 'Saskreet - Miles Apart',
    youtubeId: 'qm6aKnc323s',
    description: 'From the Eyes Across Time EP.',
  },
  {
    title: 'Saskreet - In Her Eyes',
    youtubeId: 'ZSUpuUl4z2Y',
    description: 'From the Eyes Across Time EP.',
  },
  {
    title: 'Saskreet - Unspoken Words',
    youtubeId: '2EUkM8C173U',
    description: 'From the Eyes Across Time EP.',
  },
  {
    title: 'Saskreet - Her',
    youtubeId: '12yLYYIoecA',
    description: 'Official performance visual for Her.',
  },
  {
    title: 'Saskreet - Beauty',
    youtubeId: 'Vpy6pdUDKTU',
    description: 'Official music video for Beauty.',
  },
  {
    title: 'Saskreet - Warm Touch',
    youtubeId: 'kvIaTzKJNco',
    description: 'Official music video for Warm Touch.',
  },
  {
    title: 'Saskreet - Midnight Reflections',
    youtubeId: 'gNaP9UphvDY',
    description: 'From the Glow EP.',
  },
  {
    title: 'Saskreet - Lazy Sunsets',
    youtubeId: 'i1i6CJHKMzk',
    description: 'From the Glow EP.',
  },
  {
    title: 'Saskreet - Waves of Thought',
    youtubeId: 'cRBgj5u_YzM',
    description: 'From the Glow EP.',
  },
  {
    title: 'Saskreet - Clouded Mind',
    youtubeId: 'vj0hHBP6Wwc',
    description: 'From the Glow EP.',
  },
  {
    title: 'Saskreet - Night Drift',
    youtubeId: 'WyLx7JfAl14',
    description: 'From the Glow EP.',
  },
  {
    title: 'Saskreet - Serene Horizon',
    youtubeId: 'HVFxCm91qWo',
    description: 'From the Calm Fire EP.',
  },
];

export default function Videos() {
  return (
    <section id="videos" className="py-20 px-4 bg-gradient-to-b from-white via-[#f7f5f2] to-rose-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <VideoIcon size={32} className="text-rose-500" />
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900">Videos</h2>
        </div>

        <p className="text-slate-600 max-w-3xl mb-12">
          Dive into Saskreet&apos;s visual world. Watch the latest music videos, performance visuals,
          and storytelling pieces from YouTube without leaving the site.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {videos.map((video) => (
            <div
              key={video.youtubeId}
              className="overflow-hidden rounded-xl border border-rose-100 bg-white/90 backdrop-blur shadow-lg shadow-rose-200/40"
            >
              <div className="relative w-full pt-[56.25%]">
                <iframe
                  src={`https://www.youtube.com/embed/${video.youtubeId}?rel=0`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                  loading="lazy"
                />
              </div>
              <div className="p-6 space-y-3">
                <h3 className="text-xl font-semibold text-slate-900">{video.title}</h3>
                {video.description && <p className="text-sm text-slate-600">{video.description}</p>}
                <a
                  href={`https://youtu.be/${video.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-rose-600 hover:text-rose-700 transition-colors"
                >
                  Watch on YouTube
                  <ExternalLink size={16} aria-hidden />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

