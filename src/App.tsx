import React, { useEffect, useState } from 'react';
import { TopHud } from './components/TopHud';
import { AppSidebar } from './components/AppSidebar';
import { QuestMapView } from './components/QuestMapView';
import { StudyNotesView } from './components/StudyNotesView';
import { QuestArenaView } from './components/QuestArenaView';
import { StackLabView } from './components/StackLabView';
import { ExamsView } from './components/ExamsView';
import { ProjectsView } from './components/ProjectsView';
import { BugHuntView } from './components/BugHuntView';
import { VideoTutorView } from './components/VideoTutorView';
import { FirebaseModalView } from './components/FirebaseModalView';
import { ALL_LANGUAGES, ALL_QUESTS } from './data/catalog';
import {
  createDefaultProgress,
  loadLocalProgress,
  loadSavedFirebaseConfig,
  saveLocalProgress,
  syncProgressToFirebase,
} from './lib/firebaseSync';
import { sfx } from './lib/sound';
import { getStrings, UI_LANGUAGE_OPTIONS } from './lib/i18n';
import type { ArenaStage, BugChallenge, ExamResult, LanguageId, NavTab, ProjectStep, Quest, UiLanguage, UserProgress, VideoLanguage } from './types';

export function App() {
  const [progress, setProgress] = useState<UserProgress>(() => loadLocalProgress());
  const [activeTab, setActiveTab] = useState<NavTab>('map');
  const [activeQuest, setActiveQuest] = useState<Quest>(() => {
    const saved = loadLocalProgress();
    return (saved.lastQuestId && ALL_QUESTS.find((q) => q.id === saved.lastQuestId)) || ALL_QUESTS[0];
  });
  const [activeStage, setActiveStage] = useState<ArenaStage>(() => loadLocalProgress().lastQuestStage ?? 'learn');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((curr) => (curr === msg ? null : curr)), 3200);
  };

  // Auto-save locally whenever progress changes
  useEffect(() => {
    saveLocalProgress(progress);
  }, [progress]);

  // Helper to silently cloud-sync if user connected Firebase
  const tryCloudSync = (updated: UserProgress) => {
    const cfg = loadSavedFirebaseConfig();
    if (cfg && updated.firebaseEnabled) {
      syncProgressToFirebase(cfg, updated).catch(() => {});
    }
  };

  const handleStartQuest = (quest: Quest, stage: ArenaStage = 'learn') => {
    sfx.click(progress.soundEnabled);
    setActiveQuest(quest);
    setActiveStage(stage);
    const meta = ALL_LANGUAGES.find((l) => l.trackIds.includes(quest.trackId));
    setProgress((prev) => ({
      ...prev,
      selectedLanguage: meta ? meta.id : prev.selectedLanguage,
      lastQuestId: quest.id,
      lastQuestStage: stage,
    }));
    setActiveTab('arena');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStageChange = (questId: string, stage: ArenaStage) => {
    setActiveStage(stage);
    setProgress((prev) => ({
      ...prev,
      lastQuestId: questId,
      lastQuestStage: stage,
    }));
  };

  const handleDraftChange = (questId: string, code: string) => {
    setProgress((prev) => ({
      ...prev,
      lastQuestId: questId,
      draftCodes: { ...(prev.draftCodes ?? {}), [questId]: code },
    }));
  };

  const handleCompleteQuest = (quest: Quest) => {
    setProgress((prev) => {
      if (prev.completedQuests.includes(quest.id)) return prev;
      const updated: UserProgress = {
        ...prev,
        xp: prev.xp + quest.xp,
        completedQuests: [...prev.completedQuests, quest.id],
      };
      tryCloudSync(updated);
      return updated;
    });
    sfx.levelUp(progress.soundEnabled);
    showToast(`🎉 Quest Cleared! +${quest.xp} XP earned`);
  };

  const handleRecordMistake = (questTitle: string, errorTitle: string, errorHint: string) => {
    setProgress((prev) => {
      const nextHearts = Math.max(1, prev.hearts - 1);
      const entry = {
        id: `m-${Date.now()}`,
        questTitle,
        errorTitle,
        errorHint,
        timestamp: new Date().toLocaleTimeString(),
      };
      return {
        ...prev,
        hearts: nextHearts,
        mistakeLog: [entry, ...prev.mistakeLog].slice(0, 20),
      };
    });
  };

  const handleFinishExam = (result: ExamResult) => {
    setProgress((prev) => {
      const updated: UserProgress = {
        ...prev,
        xp: prev.xp + result.xpEarned,
        examHistory: [result, ...prev.examHistory].slice(0, 30),
      };
      tryCloudSync(updated);
      return updated;
    });
    showToast(
      result.passed
        ? `🏆 Exam Passed (${result.grade})! +${result.xpEarned} XP`
        : `Exam complete! +${result.xpEarned} XP — keep practicing!`
    );
  };

  const handleToggleProjectStep = (step: ProjectStep) => {
    setProgress((prev) => {
      const already = prev.completedProjectSteps.includes(step.id);
      const completedProjectSteps = already
        ? prev.completedProjectSteps.filter((id) => id !== step.id)
        : [...prev.completedProjectSteps, step.id];
      const xpDelta = already ? -step.xp : step.xp;
      const updated: UserProgress = {
        ...prev,
        xp: Math.max(0, prev.xp + xpDelta),
        completedProjectSteps,
      };
      if (!already) {
        sfx.badge(prev.soundEnabled);
        showToast(`🚀 Milestone Done! +${step.xp} XP`);
      } else {
        sfx.click(prev.soundEnabled);
      }
      tryCloudSync(updated);
      return updated;
    });
  };

  const handleBugSolved = (bug: BugChallenge, comboScore: number) => {
    setProgress((prev) => {
      const firstTime = !prev.solvedBugs.includes(bug.id);
      const updated: UserProgress = {
        ...prev,
        xp: prev.xp + (firstTime ? bug.xp : Math.round(bug.xp * 0.25)),
        solvedBugs: firstTime ? [...prev.solvedBugs, bug.id] : prev.solvedBugs,
        bugHighScore: Math.max(prev.bugHighScore, comboScore),
      };
      tryCloudSync(updated);
      return updated;
    });
    showToast(`🐞 Bug Caught! +${bug.xp} XP`);
  };

  const handleWrongBugPick = () => {
    setProgress((prev) => ({
      ...prev,
      hearts: Math.max(1, prev.hearts - 1),
    }));
  };

  const handleToggleSound = () => {
    setProgress((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  };

  const handleRefillHearts = () => {
    setProgress((prev) => {
      if (prev.hearts >= prev.maxHearts) return prev;
      sfx.badge(prev.soundEnabled);
      showToast('❤️ Hearts fully restored! Keep learning!');
      return { ...prev, hearts: prev.maxHearts };
    });
  };

  const handleSelectLanguage = (langId: LanguageId) => {
    sfx.click(progress.soundEnabled);
    const meta = ALL_LANGUAGES.find((l) => l.id === langId) ?? ALL_LANGUAGES[0];
    setProgress((prev) => ({ ...prev, selectedLanguage: langId }));
    const firstQuest =
      ALL_QUESTS.find((q) => meta.trackIds.includes(q.trackId) && !progress.completedQuests.includes(q.id)) ??
      ALL_QUESTS.find((q) => meta.trackIds.includes(q.trackId)) ??
      ALL_QUESTS[0];
    setActiveQuest(firstQuest);
    showToast(`${meta.icon} Switched to ${meta.name}!`);
  };

  const handleChangeVideoLanguage = (videoLanguage: VideoLanguage) => {
    setProgress((prev) => ({ ...prev, videoLanguage }));
  };

  const handleSelectUiLanguage = (uiLanguage: UiLanguage) => {
    sfx.click(progress.soundEnabled);
    setProgress((prev) => ({ ...prev, uiLanguage }));
    const opt = UI_LANGUAGE_OPTIONS.find((o) => o.id === uiLanguage);
    showToast(`${opt?.flag ?? '🌐'} Language: ${opt?.label ?? uiLanguage}`);
  };

  const t = getStrings(progress.uiLanguage);

  const handleSelectTab = (tab: NavTab) => {
    sfx.click(progress.soundEnabled);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex bg-transparent">
      <AppSidebar
        progress={progress}
        activeTab={activeTab}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        onSelectTab={handleSelectTab}
        onRefillHearts={handleRefillHearts}
      />

      <div className="flex-1 min-w-0 flex flex-col min-h-screen lg:pl-64">
        <TopHud
          progress={progress}
          activeTab={activeTab}
          onOpenMenu={() => setMobileMenuOpen(true)}
          onSelectLanguage={handleSelectLanguage}
          onSelectUiLanguage={handleSelectUiLanguage}
        />

        <main className="flex-1 w-full max-w-6xl mx-auto px-3 sm:px-5 py-5 sm:py-7 overflow-x-hidden">
        {activeTab === 'map' && (
          <QuestMapView
            progress={progress}
            onSelectLanguage={handleSelectLanguage}
            onStartQuest={handleStartQuest}
            onGoToExams={() => handleSelectTab('exams')}
            onGoToProjects={() => handleSelectTab('projects')}
            onGoToBugHunt={() => handleSelectTab('bughunt')}
            onGoToVideos={() => handleSelectTab('videos')}
          />
        )}

        {activeTab === 'study' && (
          <StudyNotesView
            selectedLanguage={progress.selectedLanguage}
            uiLanguage={progress.uiLanguage}
            onSelectLanguage={handleSelectLanguage}
            onOpenArena={(quest) => handleStartQuest(quest, 'code')}
            onOpenVideo={() => handleSelectTab('videos')}
          />
        )}

        {activeTab === 'arena' && (
          <QuestArenaView
            quest={activeQuest}
            initialStage={activeStage}
            savedDraft={progress.draftCodes?.[activeQuest.id]}
            isCompleted={progress.completedQuests.includes(activeQuest.id)}
            soundEnabled={progress.soundEnabled}
            uiLanguage={progress.uiLanguage}
            videoLanguage={progress.videoLanguage ?? 'hindi'}
            onChangeVideoLanguage={handleChangeVideoLanguage}
            onBack={() => handleSelectTab('map')}
            onSelectQuest={handleStartQuest}
            onStageChange={handleStageChange}
            onDraftChange={handleDraftChange}
            onCompleteQuest={handleCompleteQuest}
            onRecordMistake={handleRecordMistake}
          />
        )}

        {activeTab === 'stacklab' && <StackLabView uiLanguage={progress.uiLanguage} />}

        {activeTab === 'videos' && (
          <VideoTutorView
            selectedLanguage={progress.selectedLanguage}
            uiLanguage={progress.uiLanguage}
            videoLanguage={progress.videoLanguage ?? 'hindi'}
            onChangeVideoLanguage={handleChangeVideoLanguage}
          />
        )}

        {activeTab === 'exams' && (
          <ExamsView progress={progress} onFinishExam={handleFinishExam} />
        )}

        {activeTab === 'projects' && (
          <ProjectsView progress={progress} onToggleStep={handleToggleProjectStep} />
        )}

        {activeTab === 'bughunt' && (
          <BugHuntView
            progress={progress}
            onBugSolved={handleBugSolved}
            onWrongPick={handleWrongBugPick}
          />
        )}

        {activeTab === 'firebase' && (
          <FirebaseModalView
            progress={progress}
            onUpdateName={(playerName) => setProgress((prev) => ({ ...prev, playerName }))}
            onImportProgress={(data) => {
              setProgress(data);
              showToast('☁️ Progress synced!');
            }}
            onResetProgress={() => {
              const fresh = createDefaultProgress();
              setProgress(fresh);
              saveLocalProgress(fresh);
            }}
          />
        )}
      </main>

      <footer className="border-t border-slate-800/70 py-5 px-4 text-center text-xs text-slate-500">
        {t.footer}
      </footer>
      </div>

      {/* Floating Game Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 px-5 py-3 rounded-2xl bg-[#131b30] border-2 border-emerald-400/70 shadow-2xl shadow-emerald-500/20 text-sm font-display font-bold text-white animate-float">
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
