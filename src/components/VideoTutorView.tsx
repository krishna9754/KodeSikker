import React, { useEffect, useMemo, useState } from 'react';
import { ExternalLink, Play, Search, Tv2, X, Link2, CheckCircle2 } from 'lucide-react';
import {
  ALL_LANGUAGES,
  VIDEO_LANGUAGES,
  buildYouTubeSearchUrl,
  extractYouTubeId,
} from '../data/catalog';
import { CURATED_VIDEOS, findDefaultVideo } from '../data/videos';
import type { LanguageId, VideoLanguage } from '../types';

interface VideoTutorViewProps {
  selectedLanguage: LanguageId;
  initialTopic?: string;
  uiLanguage?: string;
  videoLanguage: VideoLanguage;
  onChangeVideoLanguage: (lang: VideoLanguage) => void;
  onClose?: () => void;
  compact?: boolean;
}

export const VideoTutorView: React.FC<VideoTutorViewProps> = ({
  selectedLanguage,
  initialTopic,
  uiLanguage,
  videoLanguage,
  onChangeVideoLanguage,
  onClose,
  compact = false,
}) => {
  const isEnglish = uiLanguage === 'en';
  const currentTech = ALL_LANGUAGES.find((l) => l.id === selectedLanguage) ?? ALL_LANGUAGES[0];
  const [topic, setTopic] = useState(initialTopic || `${currentTech.name} full course`);
  const [customUrl, setCustomUrl] = useState('');
  const [activeVideoId, setActiveVideoId] = useState<string>(() => findDefaultVideo(selectedLanguage, videoLanguage).id);
  const [activeTitle, setActiveTitle] = useState<string>(() => findDefaultVideo(selectedLanguage, videoLanguage).title);

  // Auto-switch to the best matching real video whenever tech or spoken language changes
  useEffect(() => {
    const best = findDefaultVideo(selectedLanguage, videoLanguage);
    setActiveVideoId(best.id);
    setActiveTitle(best.title);
    if (!initialTopic) {
      setTopic(`${currentTech.name} full course`);
    }
  }, [selectedLanguage, videoLanguage, currentTech.name, initialTopic]);

  const langObj = VIDEO_LANGUAGES.find((v) => v.id === videoLanguage) ?? VIDEO_LANGUAGES[0];

  const embedSrc = useMemo(
    () => `https://www.youtube.com/embed/${activeVideoId}?rel=0&modestbranding=1`,
    [activeVideoId]
  );

  const ytSearchUrl = useMemo(
    () => buildYouTubeSearchUrl(topic || currentTech.name, videoLanguage),
    [topic, currentTech.name, videoLanguage]
  );

  const matchingVideos = useMemo(() => {
    const forTech = CURATED_VIDEOS.filter((v) => v.tech === selectedLanguage);
    const forLang = CURATED_VIDEOS.filter((v) => v.lang === videoLanguage && v.tech !== selectedLanguage);
    return [...forTech, ...forLang].slice(0, 8);
  }, [selectedLanguage, videoLanguage]);

  const handleLoadCustomUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const id = extractYouTubeId(customUrl);
    if (id) {
      setActiveVideoId(id);
      setActiveTitle('Custom YouTube Video');
    }
  };

  return (
    <div className={`space-y-5 ${compact ? '' : 'max-w-5xl mx-auto'}`}>
      {/* Header */}
      <div className="game-card rounded-3xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-300 text-[11px] font-bold uppercase tracking-wider">
              <Tv2 className="w-3.5 h-3.5" /> Verified Video Tutor
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white mt-1">
              {isEnglish ? 'Stuck? Watch & Learn Instantly!' : 'Kahi Atak Gaye? Video Dekhkar Samjho!'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
              {isEnglish
                ? 'Watch curated embedded YouTube tutorials right here in Hindi, English, Tamil, Telugu & more.'
                : 'Ab real embedded YouTube videos direct yahin play hote hain — Hindi, English, Tamil, Telugu & more!'}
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
            Select Video Language:
          </div>
          <div className="flex flex-wrap gap-2">
            {VIDEO_LANGUAGES.map((vl) => {
              const active = vl.id === videoLanguage;
              return (
                <button
                  key={vl.id}
                  onClick={() => onChangeVideoLanguage(vl.id)}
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

        {/* Search on YouTube */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            window.open(ytSearchUrl, '_blank', 'noopener,noreferrer');
          }}
          className="flex flex-col sm:flex-row gap-2.5"
        >
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Search any specific topic on YouTube..."
              className="w-full bg-[#060911] border-2 border-slate-800 focus:border-rose-400 focus:outline-none rounded-xl pl-10 pr-4 py-2.5 text-sm text-white"
            />
          </div>
          <a
            href={ytSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="game-btn game-btn-primary px-5 py-2.5 rounded-xl text-sm flex items-center justify-center gap-2 shrink-0"
          >
            Search in {langObj.label} <ExternalLink className="w-4 h-4" />
          </a>
        </form>
      </div>

      {/* Real Embedded Video Player */}
      <div className="game-card rounded-3xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="text-slate-200 flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 font-bold text-[10px] uppercase">
              <Play className="w-3 h-3 fill-emerald-300" /> Live Embed
            </span>
            <strong className="text-white">{activeTitle}</strong>
          </div>
          <a
            href={`https://www.youtube.com/watch?v=${activeVideoId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] text-cyan-400 hover:underline flex items-center gap-1"
          >
            Open on YouTube <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-[#05080f] border-2 border-slate-800">
          <iframe
            key={embedSrc}
            src={embedSrc}
            title={activeTitle}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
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
              placeholder="Paste ANY YouTube URL (watch?v=... or youtu.be/...) to play right here..."
              className="w-full bg-[#060911] border border-slate-800 focus:border-cyan-400 focus:outline-none rounded-xl pl-9 pr-3 py-2 text-xs text-slate-200"
            />
          </div>
          <button
            type="submit"
            className="game-btn game-btn-cyan px-4 py-2 rounded-xl text-xs cursor-pointer shrink-0"
          >
            Load Video
          </button>
        </form>

        {/* Curated Playable Video Library */}
        <div className="space-y-3 pt-2">
          <div className="text-xs font-bold text-amber-300 uppercase tracking-wider">
            🎬 Recommended Tutorials ({currentTech.shortName} &amp; {langObj.label})
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {matchingVideos.map((vid) => {
              const isPlaying = vid.id === activeVideoId;
              const techMeta = ALL_LANGUAGES.find((l) => l.id === vid.tech);
              return (
                <button
                  key={`${vid.tech}-${vid.lang}-${vid.id}`}
                  onClick={() => {
                    setActiveVideoId(vid.id);
                    setActiveTitle(vid.title);
                  }}
                  className={`text-left rounded-2xl overflow-hidden border-2 transition cursor-pointer group ${
                    isPlaying
                      ? 'border-emerald-400 bg-emerald-500/10'
                      : 'border-slate-800 bg-slate-900/70 hover:border-violet-400/70'
                  }`}
                >
                  <div className="relative aspect-video bg-slate-950 overflow-hidden">
                    <img
                      src={`https://i.ytimg.com/vi/${vid.id}/mqdefault.jpg`}
                      alt={vid.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      loading="lazy"
                    />
                    {isPlaying && (
                      <div className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-emerald-500 text-slate-950 text-[10px] font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Playing
                      </div>
                    )}
                  </div>
                  <div className="p-2.5 space-y-1">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase text-cyan-300">
                      <span>{techMeta?.icon}</span>
                      <span>{techMeta?.shortName}</span>
                      <span className="text-slate-600">•</span>
                      <span className="text-amber-300">{vid.lang}</span>
                    </div>
                    <div className="text-xs font-semibold text-white line-clamp-2 leading-snug">
                      {vid.title}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
