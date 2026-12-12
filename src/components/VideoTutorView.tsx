import React, { useMemo, useState } from 'react';
import { ExternalLink, Play, Search, Tv2, Sparkles, X, Link2 } from 'lucide-react';
import {
  ALL_LANGUAGES,
  VIDEO_LANGUAGES,
  buildYouTubeEmbedSearchUrl,
  buildYouTubeSearchUrl,
  extractYouTubeId,
} from '../data/catalog';
import type { LanguageId, VideoLanguage } from '../types';

interface VideoTutorViewProps {
  selectedLanguage: LanguageId;
  initialTopic?: string;
  videoLanguage: VideoLanguage;
  onChangeVideoLanguage: (lang: VideoLanguage) => void;
  onClose?: () => void;
  compact?: boolean;
}

export const VideoTutorView: React.FC<VideoTutorViewProps> = ({
  selectedLanguage,
  initialTopic,
  videoLanguage,
  onChangeVideoLanguage,
  onClose,
  compact = false,
}) => {
  const currentTech = ALL_LANGUAGES.find((l) => l.id === selectedLanguage) ?? ALL_LANGUAGES[0];
  const [topic, setTopic] = useState(initialTopic || `${currentTech.name} full course`);
  const [activeQuery, setActiveQuery] = useState(initialTopic || `${currentTech.name} full course`);
  const [customUrl, setCustomUrl] = useState('');
  const [pinnedVideoId, setPinnedVideoId] = useState<string | null>(null);

  const langObj = VIDEO_LANGUAGES.find((v) => v.id === videoLanguage) ?? VIDEO_LANGUAGES[0];

  const embedSrc = useMemo(() => {
    if (pinnedVideoId) {
      return `https://www.youtube-nocookie.com/embed/${pinnedVideoId}?rel=0&modestbranding=1`;
    }
    return buildYouTubeEmbedSearchUrl(activeQuery, videoLanguage);
  }, [activeQuery, videoLanguage, pinnedVideoId]);

  const ytSearchUrl = useMemo(
    () => buildYouTubeSearchUrl(activeQuery, videoLanguage),
    [activeQuery, videoLanguage]
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    setPinnedVideoId(null);
    setActiveQuery(topic.trim());
  };

  const handleLoadCustomUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const id = extractYouTubeId(customUrl);
    if (id) {
      setPinnedVideoId(id);
    }
  };

  const quickTopics = [
    `${currentTech.shortName} beginners tutorial`,
    `${currentTech.shortName} interview questions`,
    `${currentTech.shortName} project tutorial`,
    'DSA complete roadmap',
    'Next.js App Router crash course',
    'Express.js REST API tutorial',
  ];

  return (
    <div className={`space-y-5 ${compact ? '' : 'max-w-5xl mx-auto'}`}>
      {/* Header */}
      <div className="game-card rounded-3xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-300 text-[11px] font-bold uppercase tracking-wider">
              <Tv2 className="w-3.5 h-3.5" /> Multi-Language Video Tutor
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white mt-1">
              Kahi Atak Gaye? Video Dekhkar Samjho!
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
              Hindi, English, Tamil, Telugu, Kannada, Bengali ya Malayalam — jis language me comfortable ho usme video yahin website par play karo!
            </p>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 hover:text-white cursor-pointer"
              aria-label="Close video tutor"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Spoken Explanation Language Pills */}
        <div className="space-y-1.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Select Video Explanation Language:
          </div>
          <div className="flex flex-wrap gap-2">
            {VIDEO_LANGUAGES.map((vl) => {
              const active = vl.id === videoLanguage;
              return (
                <button
                  key={vl.id}
                  onClick={() => {
                    onChangeVideoLanguage(vl.id);
                    setPinnedVideoId(null);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-display font-bold border-2 transition cursor-pointer flex items-center gap-1.5 ${
                    active
                      ? 'bg-rose-500/20 border-rose-400 text-white shadow-md shadow-rose-500/20'
                      : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  <span>{vl.native}</span>
                  <span className="text-[11px] opacity-80">{vl.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Topic Search Bar */}
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Search topic (e.g. Jetpack Compose State, Next.js, DSA Trees, Express JWT)..."
              className="w-full bg-[#060911] border-2 border-slate-800 focus:border-rose-400 focus:outline-none rounded-xl pl-10 pr-4 py-2.5 text-sm text-white"
            />
          </div>
          <button
            type="submit"
            className="game-btn game-btn-primary px-5 py-2.5 rounded-xl text-sm flex items-center justify-center gap-2 cursor-pointer shrink-0"
          >
            <Play className="w-4 h-4 fill-white" />
            Play Video
          </button>
          <a
            href={ytSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="game-btn game-btn-ghost px-4 py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 shrink-0"
          >
            YouTube <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </form>

        {/* Quick Topics */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] text-slate-500 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Quick:
          </span>
          {quickTopics.map((qt) => (
            <button
              key={qt}
              onClick={() => {
                setTopic(qt);
                setActiveQuery(qt);
                setPinnedVideoId(null);
              }}
              className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-400/60 text-[11px] text-slate-300 hover:text-white transition cursor-pointer"
            >
              {qt}
            </button>
          ))}
        </div>
      </div>

      {/* Embedded Video Player */}
      <div className="game-card rounded-3xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="text-slate-300">
            Now Playing:{' '}
            <strong className="text-white">
              {pinnedVideoId ? 'Pinned YouTube Video' : `${activeQuery} (${langObj.label})`}
            </strong>
          </div>
          <span className="text-[11px] text-slate-500">
            Agar video block ho to upar <strong>YouTube ↗</strong> button ya custom URL paste karo
          </span>
        </div>

        <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-[#05080f] border-2 border-slate-800">
          <iframe
            key={embedSrc}
            src={embedSrc}
            title="Kode Sikker Video Tutor"
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>

        {/* Paste Any YouTube Link */}
        <form onSubmit={handleLoadCustomUrl} className="flex flex-col sm:flex-row gap-2 pt-1">
          <div className="relative flex-1">
            <Link2 className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={customUrl}
              onChange={(e) => setCustomUrl(e.target.value)}
              placeholder="Paste any YouTube video URL to play right here (optional)..."
              className="w-full bg-[#060911] border border-slate-800 focus:border-cyan-400 focus:outline-none rounded-xl pl-9 pr-3 py-2 text-xs text-slate-200"
            />
          </div>
          <button
            type="submit"
            className="game-btn game-btn-cyan px-4 py-2 rounded-xl text-xs cursor-pointer shrink-0"
          >
            Load Link
          </button>
        </form>

        {/* Recommended Creators for selected spoken language */}
        <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
          <div className="text-xs font-bold text-amber-300">
            🔥 Top Creators in {langObj.label} (click to search):
          </div>
          <div className="flex flex-wrap gap-2">
            {langObj.channels.map((ch) => (
              <button
                key={ch}
                onClick={() => {
                  const q = `${currentTech.shortName} ${ch}`;
                  setTopic(q);
                  setActiveQuery(q);
                  setPinnedVideoId(null);
                }}
                className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 hover:border-amber-400/60 text-xs text-slate-200 cursor-pointer transition"
              >
                {ch}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
