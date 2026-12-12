import React, { useState } from 'react';
import { CheckCircle2, Cloud, CloudDownload, CloudUpload, Copy, Database, ShieldCheck, Trash2, User } from 'lucide-react';
import type { UserProgress } from '../types';
import {
  loadSavedFirebaseConfig,
  pullProgressFromFirebase,
  saveFirebaseConfig,
  syncProgressToFirebase,
  type FirebaseConfigInput,
} from '../lib/firebaseSync';

interface FirebaseModalViewProps {
  progress: UserProgress;
  onUpdateName: (name: string) => void;
  onImportProgress: (data: UserProgress) => void;
  onResetProgress: () => void;
}

const FIRESTORE_RULES_SNIPPET = `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /droidquest_users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}`;

export const FirebaseModalView: React.FC<FirebaseModalViewProps> = ({
  progress,
  onUpdateName,
  onImportProgress,
  onResetProgress,
}) => {
  const existing = loadSavedFirebaseConfig();
  const [nameInput, setNameInput] = useState(progress.playerName);
  const [configJson, setConfigJson] = useState(
    existing
      ? JSON.stringify(existing, null, 2)
      : `{
  "apiKey": "YOUR_API_KEY",
  "authDomain": "your-app.firebaseapp.com",
  "projectId": "your-project-id",
  "appId": "1:123456:web:abcdef"
}`
  );
  const [statusMsg, setStatusMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [copiedRules, setCopiedRules] = useState(false);

  const parseConfig = (): FirebaseConfigInput | null => {
    try {
      const parsed = JSON.parse(configJson) as FirebaseConfigInput;
      if (!parsed.apiKey || !parsed.projectId || !parsed.appId || parsed.apiKey.includes('YOUR_')) {
        setStatusMsg({
          ok: false,
          text: 'Valid Firebase web config JSON paste karo (apiKey, projectId, appId zaroori hain).',
        });
        return null;
      }
      return parsed;
    } catch {
      setStatusMsg({ ok: false, text: 'JSON format invalid hai! Quotes aur commas check karo.' });
      return null;
    }
  };

  const handlePush = async () => {
    const cfg = parseConfig();
    if (!cfg) return;
    setLoading(true);
    setStatusMsg(null);
    saveFirebaseConfig(cfg);
    const res = await syncProgressToFirebase(cfg, progress);
    setLoading(false);
    setStatusMsg({ ok: res.ok, text: res.message });
    if (res.ok) {
      onImportProgress({ ...progress, firebaseEnabled: true });
    }
  };

  const handlePull = async () => {
    const cfg = parseConfig();
    if (!cfg) return;
    setLoading(true);
    setStatusMsg(null);
    saveFirebaseConfig(cfg);
    const res = await pullProgressFromFirebase(cfg);
    setLoading(false);
    setStatusMsg({ ok: res.ok, text: res.message });
    if (res.ok && res.data) {
      onImportProgress(res.data);
    }
  };

  const handleClearFirebase = () => {
    saveFirebaseConfig(null);
    onImportProgress({ ...progress, firebaseEnabled: false });
    setStatusMsg({ ok: true, text: 'Firebase config removed. Local auto-save still active!' });
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <section className="game-card rounded-3xl p-6 space-y-2">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 text-xs font-bold">
          <Cloud className="w-3.5 h-3.5" /> Data & Firebase Sync
        </div>
        <h1 className="text-3xl font-display font-bold text-white">Cloud Progress & Firebase Setup</h1>
        <p className="text-sm text-slate-300">
          Tumhara saara data abhi <strong>automatically Local Storage</strong> me save hota rehta hai. Agar tum chahte ho ki progress <strong>Firebase Firestore</strong> cloud me bhi sync ho, to neeche apna Firebase web config paste karo!
        </p>
      </section>

      {/* Player Profile */}
      <section className="game-card rounded-3xl p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex-1 space-y-2">
          <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
            <User className="w-4 h-4 text-violet-400" /> Player Display Name
          </label>
          <input
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            className="w-full max-w-sm bg-[#060911] border border-slate-700 focus:border-violet-500 focus:outline-none rounded-xl px-4 py-2.5 text-sm text-white"
            placeholder="Your hero name"
          />
        </div>
        <button
          onClick={() => {
            if (nameInput.trim()) {
              onUpdateName(nameInput.trim());
              setStatusMsg({ ok: true, text: `Hero name updated to "${nameInput.trim()}"!` });
            }
          }}
          className="game-btn game-btn-primary px-5 py-2.5 rounded-xl text-sm cursor-pointer"
        >
          Save Name
        </button>
      </section>

      {/* Firebase Config Sync */}
      <section className="game-card rounded-3xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display font-bold text-xl text-white flex items-center gap-2">
            <Database className="w-5 h-5 text-cyan-400" />
            Connect Your Firebase Firestore
          </h2>
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold border ${
              progress.firebaseEnabled
                ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-300'
                : 'bg-slate-800 border-slate-700 text-slate-400'
            }`}
          >
            {progress.firebaseEnabled ? '● Cloud Sync Connected' : 'Local Mode Only'}
          </span>
        </div>

        <ol className="list-decimal list-inside text-xs text-slate-300 space-y-1">
          <li>Firebase Console me naya project banao aur <strong>Anonymous Authentication</strong> enable karo.</li>
          <li><strong>Cloud Firestore</strong> database create karo aur neeche diye Security Rules paste karo.</li>
          <li>Project Settings → Web App se apna <code>firebaseConfig</code> JSON yahan paste karke <strong>Push to Cloud</strong> dabao!</li>
        </ol>

        <textarea
          value={configJson}
          onChange={(e) => setConfigJson(e.target.value)}
          spellCheck={false}
          className="code-editor w-full min-h-[160px] bg-[#060911] border border-slate-800 focus:border-cyan-500 focus:outline-none rounded-2xl p-4 text-xs text-cyan-200 leading-relaxed"
        />

        {statusMsg && (
          <div
            className={`p-3.5 rounded-xl text-xs border flex items-center gap-2 ${
              statusMsg.ok
                ? 'bg-emerald-500/12 border-emerald-500/40 text-emerald-200'
                : 'bg-rose-500/12 border-rose-500/40 text-rose-200'
            }`}
          >
            {statusMsg.ok && <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />}
            <span>{statusMsg.text}</span>
          </div>
        )}

        <div className="flex flex-wrap gap-3">
          <button
            disabled={loading}
            onClick={handlePush}
            className="game-btn game-btn-cyan px-5 py-2.5 rounded-xl text-sm flex items-center gap-2 disabled:opacity-50 cursor-pointer"
          >
            <CloudUpload className="w-4 h-4" />
            {loading ? 'Syncing...' : 'Push Progress to Cloud'}
          </button>
          <button
            disabled={loading}
            onClick={handlePull}
            className="game-btn game-btn-ghost px-5 py-2.5 rounded-xl text-sm flex items-center gap-2 disabled:opacity-50 cursor-pointer"
          >
            <CloudDownload className="w-4 h-4" />
            Pull from Cloud
          </button>
          {existing && (
            <button
              onClick={handleClearFirebase}
              className="px-4 py-2.5 rounded-xl text-xs text-rose-300 hover:bg-rose-500/10 border border-rose-500/30 cursor-pointer"
            >
              Disconnect
            </button>
          )}
        </div>
      </section>

      {/* Firestore Security Rules */}
      <section className="game-card rounded-3xl p-6 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-display font-bold text-lg text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            Recommended Firestore Security Rules
          </h3>
          <button
            onClick={() => {
              navigator.clipboard.writeText(FIRESTORE_RULES_SNIPPET).catch(() => {});
              setCopiedRules(true);
              setTimeout(() => setCopiedRules(false), 1500);
            }}
            className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-xs text-slate-200 flex items-center gap-1.5 cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" />
            {copiedRules ? 'Copied!' : 'Copy Rules'}
          </button>
        </div>
        <pre className="bg-[#060911] border border-slate-800 rounded-2xl p-4 text-xs text-emerald-200 overflow-x-auto">
          <code>{FIRESTORE_RULES_SNIPPET}</code>
        </pre>
      </section>

      {/* Danger Zone */}
      <section className="game-card rounded-3xl p-6 flex flex-wrap items-center justify-between gap-4 border-rose-500/30">
        <div>
          <div className="font-display font-bold text-base text-rose-300">Reset Local Progress</div>
          <p className="text-xs text-slate-400">Agar fresh start karna ho to local XP, quests aur exam history clear kar sakte ho.</p>
        </div>
        <button
          onClick={() => {
            if (window.confirm('Pakka saara local progress reset karna hai?')) {
              onResetProgress();
              setStatusMsg({ ok: true, text: 'Local progress reset ho gaya. Fresh journey shuru!' });
            }
          }}
          className="px-4 py-2 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-300 hover:bg-rose-500/25 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
        >
          <Trash2 className="w-4 h-4" /> Reset Data
        </button>
      </section>
    </div>
  );
};
