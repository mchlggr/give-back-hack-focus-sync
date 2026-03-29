'use client'

import Image from 'next/image';
import { useState, type FC } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Home,
  PlusCircle,
  TrendingUp,
  Users,
  CheckCircle2,
  Pill,
  Moon,
  Utensils,
  Heart,
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Lightbulb,
  Mic,
  Paperclip,
  Share2,
  Target,
  Menu,
  Verified,
  X,
  type LucideIcon,
} from 'lucide-react';
import type { DailyLog, View } from './types';

type LogFormData = Omit<DailyLog, 'sleepHours'> & {
  sleepHours: string;
};

type SessionNotesPreviewId = 'julian' | 'sarah';

type SessionNotesPreview = {
  provider: string;
  role: string;
  label: string;
  lead: string;
  sections: Array<{
    title: string;
    items: string[];
  }>;
  sourceNote: string;
};

const VIEW_TITLES: Record<View, string> = {
  home: 'Focus Sync',
  log: 'Daily Log',
  roadmap: 'Roadmap',
  insights: 'Insights',
  schedule: 'Schedule',
  team: 'Team',
  profile: 'Profile',
};

const SESSION_NOTES_PREVIEWS: Record<SessionNotesPreviewId, SessionNotesPreview> = {
  julian: {
    provider: 'Dr. Julian Vance',
    role: 'Psychiatrist',
    label: 'Prototype Visit Summary',
    lead:
      'Mock example: this draft restates patterns already captured in symptom tracking so the patient has a clear, factual summary to bring into the visit.',
    sections: [
      {
        title: 'Recent patient-reported patterns',
        items: [
          'The patient logged stronger focus and easier task initiation on mornings when medication was taken on time.',
          'Several shorter-sleep nights were followed by lower energy and more difficulty staying on task the next day.',
          'The patient noted lower appetite earlier in the day, with appetite returning later in the evening.',
        ],
      },
      {
        title: 'Symptoms and details the patient tracked',
        items: [
          'Dry mouth and headache were marked on a few recent check-ins.',
          'On mornings when the routine started later than usual, distractibility and start-up resistance were more noticeable by late morning.',
          'The patient described the day as less predictable when breakfast timing shifted or sleep was shortened.',
        ],
      },
      {
        title: 'Topics the patient may want to bring up',
        items: [
          'Whether the current routine matches how the patient\'s mornings actually unfold.',
          'Whether the appetite, dry mouth, or headache notes are worth discussing in more detail.',
          'What additional information would be helpful for the patient to keep tracking before the next check-in.',
        ],
      },
    ],
    sourceNote: 'Prototype only. Mock data based on symptom tracking, sleep, appetite, and medication log entries.',
  },
  sarah: {
    provider: 'Sarah Mitchell',
    role: 'ADHD Coach',
    label: 'Prototype Coaching Summary',
    lead:
      'Mock example: this draft summarizes patterns the patient has already logged so they can start the coaching conversation with concrete examples.',
    sections: [
      {
        title: 'Recent patient-reported patterns',
        items: [
          'Task completion was higher on days when the first work block was chosen the night before.',
          'Shorter, concrete task lists felt easier to start than open-ended daily goals.',
          'Energy and social connection were both rated higher on days with earlier movement or time outside.',
        ],
      },
      {
        title: 'Situations that felt harder',
        items: [
          'Low-sleep mornings were associated with avoidance of administrative or multi-step tasks.',
          'Switching between obligations often led to a stalled restart on the next task.',
          'Follow-through was weaker when there was no visible accountability cue or defined first step.',
        ],
      },
      {
        title: 'Topics the patient may want to discuss',
        items: [
          'Which existing routines felt easiest to repeat on lower-energy mornings.',
          'How to make weekly priorities visible before the day begins.',
          'What kind of accountability structure feels realistic between coaching sessions.',
        ],
      },
    ],
    sourceNote: 'Prototype only. Mock data based on daily tasks, energy ratings, social check-ins, and reflection prompts.',
  },
};

// --- Components ---

const BottomNav = ({ activeView, setView }: { activeView: View, setView: (v: View) => void }) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'log', label: 'Log', icon: PlusCircle },
    { id: 'roadmap', label: 'Roadmap', icon: TrendingUp },
    { id: 'team', label: 'Team', icon: Users },
  ] satisfies Array<{
    id: View;
    label: string;
    icon: LucideIcon;
  }>;

  return (
    <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-3 bg-surface/80 backdrop-blur-md rounded-t-[24px] z-50 shadow-[0_-8px_24px_rgba(49,51,46,0.06)]">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setView(item.id)}
          className={`flex flex-col items-center justify-center px-4 py-1 transition-all active:scale-95 ${
            activeView === item.id
              ? 'bg-gradient-to-br from-primary to-[#618985] text-white rounded-2xl'
              : 'text-outline hover:text-primary'
          }`}
        >
          <item.icon size={24} className={activeView === item.id ? 'fill-current' : ''} />
          <span className="font-headline text-[10px] tracking-tight mt-1">{item.label}</span>
        </button>
      ))}
    </nav>
  );
};

const Header = ({ title }: { title: string }) => (
  <header className="fixed top-0 w-full z-50 flex h-20 items-center justify-between bg-surface/90 px-6 backdrop-blur-md">
    <div className="flex items-center gap-4">
      <button
        aria-label="Open menu"
        className="rounded-2xl p-1 text-primary transition-transform active:scale-95"
        type="button"
      >
        <Menu size={30} />
      </button>
      <span className="font-headline text-2xl font-bold tracking-tight text-primary">{title}</span>
    </div>
    <div className="h-11 w-11 rounded-full overflow-hidden border-2 border-primary-container bg-surface-container shadow-sm">
      <Image
        src="https://picsum.photos/seed/focus-sync-user/100/100"
        alt="Profile"
        width={100}
        height={100}
        sizes="44px"
        className="w-full h-full object-cover"
      />
    </div>
  </header>
);

const SessionNotesModal = ({
  previewId,
  onClose,
}: {
  previewId: SessionNotesPreviewId | null;
  onClose: () => void;
}) => {
  const preview = previewId ? SESSION_NOTES_PREVIEWS[previewId] : null;

  return (
    <AnimatePresence>
      {preview && (
        <>
          <motion.div
            key="session-notes-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[70] bg-on-surface/20 backdrop-blur-sm"
          />

          <motion.div
            key="session-notes-panel"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 32 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="fixed inset-x-3 bottom-3 z-[80] max-h-[85vh] overflow-hidden rounded-[2rem] border border-surface-container-high bg-surface shadow-[0_24px_60px_rgba(49,51,46,0.16)] md:left-1/2 md:right-auto md:top-1/2 md:bottom-auto md:w-[min(42rem,calc(100vw-2rem))] md:-translate-x-1/2 md:-translate-y-1/2"
            role="dialog"
            aria-modal="true"
            aria-labelledby="session-notes-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-surface-container-high bg-surface-container-low px-5 py-5 sm:px-6">
              <div className="space-y-2">
                <span className="inline-flex rounded-full bg-primary-container px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-on-primary-container">
                  {preview.label}
                </span>
                <div className="space-y-1">
                  <h2 id="session-notes-title" className="font-headline text-2xl font-bold text-on-surface">
                    {preview.provider}
                  </h2>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">
                    {preview.role}
                  </p>
                </div>
              </div>

              <button
                aria-label="Close notes preview"
                className="rounded-2xl bg-surface px-3 py-3 text-outline transition-colors hover:text-primary"
                onClick={onClose}
                type="button"
              >
                <X size={18} />
              </button>
            </div>

            <div className="max-h-[calc(85vh-7.5rem)] space-y-5 overflow-y-auto px-5 py-5 sm:px-6">
              <div className="rounded-[1.5rem] border border-primary-container bg-primary-container/45 px-4 py-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-on-primary-container">
                  Prototype Example
                </p>
                <p className="mt-2 text-sm leading-relaxed text-on-primary-container">
                  Mock data. This preview is intended to restate patient-tracked patterns for discussion only.
                </p>
              </div>

              <p className="rounded-[1.5rem] bg-surface-container-low px-4 py-4 text-sm leading-relaxed text-on-surface">
                {preview.lead}
              </p>

              {preview.sections.map((section) => (
                <section key={section.title} className="rounded-[1.5rem] bg-surface-container-lowest p-4 shadow-sm">
                  <h3 className="font-headline text-lg font-bold text-on-surface">{section.title}</h3>
                  <ul className="mt-3 space-y-2">
                    {section.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-on-surface-variant">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}

              <div className="rounded-[1.5rem] border border-outline-variant/60 bg-surface px-4 py-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-outline">Source</p>
                <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">{preview.sourceNote}</p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// --- Views ---

const HomeView: FC<{ setView: (v: View) => void }> = ({ setView }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="pt-28 px-6 pb-32 max-w-4xl mx-auto space-y-8"
    >
      <section className="space-y-1">
        <h1 className="font-headline text-3xl font-extrabold tracking-tight text-on-surface">Hello, Sarah</h1>
        <p className="text-on-surface-variant font-medium">Your sanctuary is ready for today.</p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 relative overflow-hidden bg-gradient-to-br from-primary to-primary-dim p-8 rounded-[2.5rem] text-white flex flex-col justify-between min-h-[240px]">
          <div className="relative z-10">
            <span className="font-headline text-lg opacity-90">Daily Score</span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="font-headline text-6xl font-bold">78%</span>
              <span className="text-xl font-medium opacity-80">/ 100</span>
            </div>
          </div>
          <div className="relative z-10 mt-4 flex items-center gap-2">
            <CheckCircle2 size={24} className="text-primary-container" />
            <p className="font-medium">You&apos;re doing great! Today is 12% higher than yesterday.</p>
          </div>
          <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-primary-container/20 rounded-full blur-3xl"></div>
          <div className="absolute right-10 top-0 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
        </div>

        <div className="bg-tertiary-container p-8 rounded-[2.5rem] flex flex-col justify-between min-h-[240px] relative overflow-hidden">
          <div>
            <div className="flex justify-between items-start">
              <span className="font-headline text-on-tertiary-container text-xs font-semibold uppercase tracking-wider">Medication</span>
              <Pill size={20} className="text-on-tertiary-container" />
            </div>
            <p className="text-on-tertiary-container text-2xl font-bold mt-4">Next Dose at 10:00 AM</p>
            <p className="text-on-tertiary-container/70 text-sm mt-1">Metadate CD • with breakfast</p>
          </div>
          <button className="w-full bg-on-tertiary-container text-tertiary-container font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95">
            <CheckCircle2 size={20} />
            Mark as Taken
          </button>
        </div>
      </section>

      <section className="grid grid-cols-3 gap-4">
        <div className="bg-surface-container-low p-4 rounded-3xl flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <Moon size={18} className="text-tertiary" />
            <span className="text-[10px] font-bold text-outline uppercase">Sleep</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-headline font-bold">7.2</span>
            <span className="text-[10px] text-on-surface-variant">hrs</span>
          </div>
          <div className="flex gap-1 items-end h-8">
            <div className="w-full bg-outline-variant h-2/3 rounded-full"></div>
            <div className="w-full bg-outline-variant h-1/2 rounded-full"></div>
            <div className="w-full bg-tertiary h-full rounded-full"></div>
            <div className="w-full bg-outline-variant h-3/4 rounded-full"></div>
          </div>
        </div>
        <div className="bg-surface-container-low p-4 rounded-3xl flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <Utensils size={18} className="text-secondary" />
            <span className="text-[10px] font-bold text-outline uppercase">Appetite</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-headline font-bold">Good</span>
          </div>
          <div className="flex gap-1 items-end h-8">
            <div className="w-full bg-outline-variant h-1/2 rounded-full"></div>
            <div className="w-full bg-secondary h-full rounded-full"></div>
            <div className="w-full bg-secondary h-3/4 rounded-full"></div>
            <div className="w-full bg-outline-variant h-2/3 rounded-full"></div>
          </div>
        </div>
        <div className="bg-surface-container-low p-4 rounded-3xl flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <Heart size={18} className="text-primary" />
            <span className="text-[10px] font-bold text-outline uppercase">Social</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-headline font-bold">High</span>
          </div>
          <div className="flex gap-1 items-end h-8">
            <div className="w-full bg-primary h-full rounded-full"></div>
            <div className="w-full bg-outline-variant h-2/3 rounded-full"></div>
            <div className="w-full bg-outline-variant h-1/2 rounded-full"></div>
            <div className="w-full bg-primary h-3/4 rounded-full"></div>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex justify-between items-end">
          <h2 className="font-headline text-2xl font-bold text-on-surface">Upcoming</h2>
          <button onClick={() => setView('schedule')} className="text-primary font-semibold text-sm hover:underline">View All</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="group flex items-center p-6 bg-surface-container-lowest rounded-[1.5rem] hover:bg-surface-container-high transition-colors shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-secondary-container flex items-center justify-center text-on-secondary-container mr-4">
              <Target size={24} />
            </div>
            <div className="flex-grow">
              <h3 className="font-headline font-semibold text-on-surface">Mindfulness</h3>
              <p className="text-on-surface-variant text-sm">5-minute breathing</p>
            </div>
            <div className="text-right">
              <span className="font-headline font-bold text-secondary">02:00</span>
              <span className="block text-[10px] uppercase tracking-widest text-outline">PM</span>
            </div>
          </div>
          <div className="group flex items-center p-6 bg-surface-container-low rounded-[1.5rem] hover:bg-surface-container-high transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-primary-container flex items-center justify-center text-on-primary-container mr-4">
              <BookOpen size={24} />
            </div>
            <div className="flex-grow">
              <h3 className="font-headline font-semibold text-on-surface">Journaling</h3>
              <p className="text-on-surface-variant text-sm">Reflection of the day</p>
            </div>
            <div className="text-right">
              <span className="font-headline font-bold text-primary">08:30</span>
              <span className="block text-[10px] uppercase tracking-widest text-outline">PM</span>
            </div>
          </div>
          <div className="md:col-span-2 relative overflow-hidden rounded-[1.5rem] h-28">
            <Image
              src="https://picsum.photos/seed/nature/800/200"
              alt="Serene Greenery"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-high/80 to-transparent flex items-end p-4">
              <p className="text-on-surface text-xs font-medium italic">&ldquo;Nature does not hurry, yet everything is accomplished.&rdquo;</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-container-low rounded-[2.5rem] p-8 space-y-6">
        <h2 className="font-headline text-xl font-bold text-on-surface">Weekly Trend</h2>
        <div className="flex items-end justify-between h-32 gap-2">
          <div className="w-full bg-surface-container-highest rounded-t-full h-[40%]"></div>
          <div className="w-full bg-surface-container-highest rounded-t-full h-[60%]"></div>
          <div className="w-full bg-surface-container-highest rounded-t-full h-[35%]"></div>
          <div className="w-full bg-primary/40 rounded-t-full h-[85%]"></div>
          <div className="w-full bg-primary/20 rounded-t-full h-[55%]"></div>
          <div className="w-full bg-primary rounded-t-full h-[78%]"></div>
          <div className="w-full bg-surface-container-highest rounded-t-full h-[20%] opacity-50"></div>
        </div>
        <div className="flex justify-between text-[10px] font-bold text-outline tracking-widest">
          <span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>SUN</span>
        </div>
      </section>
    </motion.div>
  );
};

const LogView: FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [logData, setLogData] = useState<LogFormData>({
    mood: '',
    medication: '',
    appetite: 3,
    sleepHours: '',
    sleepQuality: 'Fair',
    taskCompletion: 65,
    sideEffects: [] as string[],
    socialConnection: 4
  });
  const totalSteps = 7;

  const nextStep = () => {
    if (step < totalSteps) setStep(step + 1);
    else onComplete();
  };

  const updateData = <K extends keyof LogFormData>(key: K, value: LogFormData[K]) => {
    setLogData(prev => ({ ...prev, [key]: value }));
  };

  const toggleSideEffect = (effect: string) => {
    setLogData(prev => ({
      ...prev,
      sideEffects: prev.sideEffects.includes(effect)
        ? prev.sideEffects.filter(e => e !== effect)
        : [...prev.sideEffects, effect]
    }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="pt-28 pb-32 px-6 max-w-2xl mx-auto min-h-screen"
    >
      <div className="mb-10 flex items-center justify-between">
        <div className="flex-1 h-1.5 bg-surface-container rounded-full overflow-hidden mr-4">
          <div
            className="h-full bg-gradient-to-r from-primary to-primary-container rounded-full transition-all duration-500"
            style={{ width: `${(step / totalSteps) * 100}%` }}
          ></div>
        </div>
        <span className="font-headline text-primary font-medium text-sm whitespace-nowrap">Step {step} of {totalSteps}</span>
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.section
            key="step1"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-8"
          >
            <header className="space-y-4">
              <h1 className="font-headline text-3xl font-bold text-on-background leading-tight">
                How are you <span className="text-primary italic">feeling</span> today?
              </h1>
              <p className="text-on-surface-variant text-lg">Check in with your baseline emotional state.</p>
            </header>
            <div className="grid grid-cols-2 gap-4">
              {['Balanced', 'Calm', 'Anxious', 'Low Energy'].map((mood, i) => (
                <button
                  key={mood}
                  onClick={() => {
                    updateData('mood', mood);
                    nextStep();
                  }}
                  className={`p-6 rounded-2xl bg-surface-container-low border-2 flex flex-col items-center gap-3 transition-all ${
                    logData.mood === mood ? 'border-primary ring-2 ring-primary/20' : 'border-transparent hover:border-outline-variant'
                  }`}
                >
                  <span className="text-4xl">{['😊', '🌤️', '🌪️', '🥱'][i]}</span>
                  <span className={`font-headline font-medium ${logData.mood === mood ? 'text-primary' : 'text-on-surface-variant'}`}>{mood}</span>
                </button>
              ))}
            </div>
          </motion.section>
        )}

        {step === 2 && (
          <motion.section
            key="step2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-8"
          >
            <header className="space-y-4">
              <h1 className="font-headline text-2xl font-bold text-on-background">Medication Adherence</h1>
              <p className="text-on-surface-variant">Did you take your prescribed dose today?</p>
            </header>
            <div className="space-y-3">
              {[
                { label: 'Yes, on time', icon: CheckCircle2, color: 'text-primary' },
                { label: 'Yes, but late', icon: Calendar, color: 'text-outline' },
                { label: 'Missed dose', icon: PlusCircle, color: 'text-error' },
                { label: 'No / Off day', icon: PlusCircle, color: 'text-outline' }
              ].map((opt) => (
                <button
                  key={opt.label}
                  onClick={() => {
                    updateData('medication', opt.label);
                    nextStep();
                  }}
                  className={`w-full p-5 rounded-xl bg-surface-container-lowest border flex items-center justify-between hover:bg-primary-container/20 transition-colors ${
                    logData.medication === opt.label ? 'border-primary bg-primary/5' : 'border-outline-variant'
                  }`}
                >
                  <span className="font-headline font-medium text-on-surface">{opt.label}</span>
                  <opt.icon size={24} className={opt.color} />
                </button>
              ))}
            </div>
          </motion.section>
        )}

        {step === 3 && (
          <motion.section
            key="step3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-8"
          >
            <header className="space-y-4">
              <h1 className="font-headline text-2xl font-bold text-on-background">Appetite Level</h1>
              <p className="text-on-surface-variant">How has your interest in food been today?</p>
            </header>
            <div className="bg-surface-container-low rounded-[2rem] p-8 space-y-10">
              <div className="flex justify-between items-end h-20 px-4">
                <div className={`flex flex-col items-center gap-2 transition-opacity ${logData.appetite < 2 ? 'opacity-100' : 'opacity-40'}`}>
                  <span className="text-3xl">🏜️</span>
                  <span className="font-label text-[10px] uppercase tracking-widest">None</span>
                </div>
                <div className={`flex flex-col items-center gap-2 transition-all ${logData.appetite >= 2 && logData.appetite <= 4 ? 'scale-125' : 'opacity-40'}`}>
                  <span className="text-4xl">🥗</span>
                  <span className={`font-label text-[10px] uppercase tracking-widest ${logData.appetite >= 2 && logData.appetite <= 4 ? 'text-primary font-bold' : ''}`}>Normal</span>
                </div>
                <div className={`flex flex-col items-center gap-2 transition-opacity ${logData.appetite > 4 ? 'opacity-100' : 'opacity-40'}`}>
                  <span className="text-3xl">🍔</span>
                  <span className="font-label text-[10px] uppercase tracking-widest">High</span>
                </div>
              </div>
              <div className="px-2">
                <input
                  className="w-full accent-primary h-3 bg-surface-container-highest rounded-full appearance-none cursor-pointer"
                  max="5"
                  min="1"
                  type="range"
                  value={logData.appetite}
                  onChange={(e) => updateData('appetite', Number.parseInt(e.target.value, 10))}
                />
                <div className="flex justify-between mt-4 px-1">
                  <span className="font-label text-xs text-outline">Suppressed</span>
                  <span className="font-label text-xs text-outline">Increased</span>
                </div>
              </div>
            </div>
            <button
              onClick={nextStep}
              className="w-full h-16 bg-gradient-to-br from-primary to-[#618985] text-white rounded-xl font-headline font-semibold text-lg flex items-center justify-center gap-2 shadow-lg active:scale-95"
            >
              Continue to Next Step
              <ArrowRight size={20} />
            </button>
          </motion.section>
        )}

        {step === 4 && (
          <motion.section
            key="step4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-8"
          >
            <header className="space-y-4">
              <h1 className="font-headline text-2xl font-bold text-on-background">Sleep Quality</h1>
              <p className="text-on-surface-variant">Reflect on last night&apos;s rest.</p>
            </header>
            <div className="grid grid-cols-1 gap-6">
              <div className="space-y-3">
                <label className="font-label text-sm text-outline uppercase tracking-wider">Hours of Sleep</label>
                <div className="flex items-center gap-4 bg-surface-container-lowest p-4 rounded-xl border border-outline-variant">
                  <Moon size={20} className="text-primary" />
                  <input
                    className="bg-transparent border-none focus:ring-0 w-full font-headline text-lg"
                    placeholder="e.g. 7.5"
                    type="number"
                    step="0.5"
                    value={logData.sleepHours}
                    onChange={(e) => updateData('sleepHours', e.target.value)}
                  />
                  <span className="text-on-surface-variant">hrs</span>
                </div>
              </div>
              <div className="space-y-3">
                <label className="font-label text-sm text-outline uppercase tracking-wider">Quality</label>
                <div className="flex gap-2">
                  {['Poor', 'Fair', 'Deep'].map((q) => (
                    <button
                      key={q}
                      onClick={() => updateData('sleepQuality', q)}
                      className={`flex-1 py-3 rounded-lg border transition-all text-sm ${
                        logData.sleepQuality === q
                          ? 'bg-primary/10 border-2 border-primary font-bold text-primary'
                          : 'border-outline-variant font-medium hover:bg-primary/5 text-on-surface-variant'
                      }`}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <button
              onClick={nextStep}
              className="w-full h-16 bg-gradient-to-br from-primary to-[#618985] text-white rounded-xl font-headline font-semibold text-lg flex items-center justify-center gap-2 shadow-lg active:scale-95"
            >
              Continue to Next Step
              <ArrowRight size={20} />
            </button>
          </motion.section>
        )}

        {step === 5 && (
          <motion.section
            key="step5"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-8"
          >
            <header className="space-y-4">
              <h1 className="font-headline text-2xl font-bold text-on-background">Task Completion</h1>
              <p className="text-on-surface-variant">What percentage of your goals were met today?</p>
            </header>
            <div className="flex flex-col items-center py-8 bg-surface-container-low rounded-[2rem]">
              <div className="relative w-48 h-48 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle className="text-surface-container-highest" cx="96" cy="96" fill="transparent" r="88" stroke="currentColor" strokeWidth="8"></circle>
                  <circle
                    className="text-primary transition-all duration-500"
                    cx="96"
                    cy="96"
                    fill="transparent"
                    r="88"
                    stroke="currentColor"
                    strokeDasharray="552.9"
                    strokeDashoffset={552.9 - (552.9 * logData.taskCompletion) / 100}
                    strokeWidth="8"
                  ></circle>
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-4xl font-headline font-bold text-on-background">{logData.taskCompletion}%</span>
                  <span className="text-xs text-outline uppercase">Completed</span>
                </div>
              </div>
              <div className="w-full px-12 mt-8">
                <input
                  className="w-full accent-primary cursor-pointer"
                  max="100"
                  min="0"
                  type="range"
                  value={logData.taskCompletion}
                  onChange={(e) => updateData('taskCompletion', Number.parseInt(e.target.value, 10))}
                />
              </div>
            </div>
            <button
              onClick={nextStep}
              className="w-full h-16 bg-gradient-to-br from-primary to-[#618985] text-white rounded-xl font-headline font-semibold text-lg flex items-center justify-center gap-2 shadow-lg active:scale-95"
            >
              Continue to Next Step
              <ArrowRight size={20} />
            </button>
          </motion.section>
        )}

        {step === 6 && (
          <motion.section
            key="step6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-8"
          >
            <header className="space-y-4">
              <h1 className="font-headline text-2xl font-bold text-on-background">Side Effects</h1>
              <p className="text-on-surface-variant">Any physical or mental responses to track?</p>
            </header>
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {['Dry Mouth', 'Headache', 'Nausea', 'Restless'].map((effect) => (
                  <button
                    key={effect}
                    onClick={() => toggleSideEffect(effect)}
                    className={`px-4 py-2 rounded-full border text-sm transition-colors ${
                      logData.sideEffects.includes(effect)
                        ? 'border-2 border-primary bg-primary/10 text-primary font-medium'
                        : 'border-outline-variant bg-surface-container-lowest hover:bg-primary/5'
                    }`}
                  >
                    {effect}
                  </button>
                ))}
                <button className="px-4 py-2 rounded-full border border-outline-variant text-sm bg-surface-container-lowest hover:bg-primary hover:text-white transition-colors">+ Custom</button>
              </div>
              <textarea className="w-full min-h-[120px] rounded-xl border-outline-variant bg-surface-container-lowest focus:ring-primary focus:border-primary p-4 text-sm" placeholder="Add additional details about how you're feeling..."></textarea>
            </div>
            <button
              onClick={nextStep}
              className="w-full h-16 bg-gradient-to-br from-primary to-[#618985] text-white rounded-xl font-headline font-semibold text-lg flex items-center justify-center gap-2 shadow-lg active:scale-95"
            >
              Continue to Next Step
              <ArrowRight size={20} />
            </button>
          </motion.section>
        )}

        {step === 7 && (
          <motion.section
            key="step7"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-8"
          >
            <header className="space-y-4">
              <h1 className="font-headline text-2xl font-bold text-on-background">Social Connection</h1>
              <p className="text-on-surface-variant">How was your interaction with others today?</p>
            </header>
            <div className="space-y-4">
              <div className="flex gap-4 p-6 bg-surface-container-low rounded-2xl items-center">
                <div className="w-14 h-14 rounded-full bg-secondary-container flex items-center justify-center shrink-0">
                  <Users size={30} className="text-on-secondary-container" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-on-surface leading-tight mb-2">My social interactions felt:</p>
                  <div className="flex justify-between items-center">
                    <span className="text-outline">☹️</span>
                    <input
                      className="mx-4 flex-1 accent-primary cursor-pointer"
                      max="5"
                      min="1"
                      type="range"
                      value={logData.socialConnection}
                      onChange={(e) => updateData('socialConnection', Number.parseInt(e.target.value, 10))}
                    />
                    <span className="text-primary">😊</span>
                  </div>
                </div>
              </div>
            </div>
            <button
              onClick={nextStep}
              className="w-full h-16 bg-gradient-to-br from-primary to-[#618985] text-white rounded-xl font-headline font-semibold text-lg flex items-center justify-center gap-2 shadow-lg active:scale-95"
            >
              Complete Log
              <ArrowRight size={20} />
            </button>
          </motion.section>
        )}

        {step > 7 && (
          <motion.div
            key="other-steps"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-8"
          >
            <p className="text-center text-on-surface-variant py-20">Log complete!</p>
            <button
              onClick={onComplete}
              className="w-full h-16 bg-gradient-to-br from-primary to-[#618985] text-white rounded-xl font-headline font-semibold text-lg flex items-center justify-center gap-2 shadow-lg active:scale-95"
            >
              Go to Insights
              <ArrowRight size={20} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-12 flex gap-6 items-start p-6 bg-surface-container-lowest rounded-xl border border-outline-variant/30">
        <div className="w-12 h-12 shrink-0 flex items-center justify-center bg-secondary-container text-on-secondary-container rounded-full">
          <Lightbulb size={24} />
        </div>
        <div className="space-y-1">
          <h3 className="font-headline font-semibold text-on-surface text-sm">Logging Tip</h3>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            Consistency is more important than precision. Even a quick 1-minute check-in provides valuable data over time.
          </p>
        </div>
      </div>
    </motion.div>
  );
};

const RoadmapView: FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="pt-24 px-6 pb-32 max-w-2xl mx-auto space-y-8"
    >
      <section className="space-y-2 pt-4">
        <h1 className="font-headline text-3xl font-extrabold text-primary tracking-tight">Roadmap</h1>
        <p className="text-on-surface-variant">Tracking your cognitive evolution and milestones.</p>
      </section>

      <section className="bg-surface-container-lowest rounded-xl p-6 shadow-sm space-y-6">
        <div className="flex justify-between items-end">
          <div>
            <span className="text-xs text-outline font-medium">Efficacy Score</span>
            <h2 className="text-4xl font-headline font-bold text-primary tracking-tighter">84<span className="text-lg font-normal text-outline-variant ml-1">/100</span></h2>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-xs text-secondary font-semibold bg-secondary-container px-2 py-1 rounded-full">+12% vs last month</span>
          </div>
        </div>
        <div className="h-32 w-full relative flex items-end gap-1">
          {[40, 55, 45, 70, 65, 85, 95].map((h, i) => (
            <div
              key={i}
              className={`flex-1 rounded-t-full ${i >= 5 ? 'bg-primary' : 'bg-surface-container-high'}`}
              style={{ height: `${h}%` }}
            ></div>
          ))}
        </div>
        <div className="flex justify-between text-[10px] text-outline font-medium tracking-widest uppercase">
          <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
        </div>
      </section>

      <section className="relative">
        <div className="absolute left-[19px] top-4 bottom-0 w-[2px] bg-surface-container-highest rounded-full"></div>
        <div className="space-y-10 relative">
          <div className="relative pl-12">
            <div className="absolute left-0 top-1 w-10 h-10 bg-primary rounded-full flex items-center justify-center ring-4 ring-surface shadow-lg z-10">
              <Pill size={20} className="text-white" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-start">
                <h3 className="font-headline font-bold text-primary leading-tight">Active Treatment Plan</h3>
                <span className="text-[10px] font-bold text-primary bg-primary-container px-2 py-0.5 rounded-full uppercase tracking-wider">Current</span>
              </div>
              <div className="bg-surface-container-low rounded-xl p-4 border border-primary/5">
                <p className="font-semibold text-on-surface">Vyvanse 30mg</p>
                <p className="text-sm text-on-surface-variant mt-1 leading-relaxed">Morning dose. Observation period: Week 4 of 6. Focusing on executive function stabilization.</p>
                <div className="mt-4 flex gap-2">
                  <span className="text-[11px] bg-white/50 text-outline px-2 py-1 rounded-lg">Daily Check-in</span>
                  <span className="text-[11px] bg-white/50 text-outline px-2 py-1 rounded-lg">Pulse Track</span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative pl-12">
            <div className="absolute left-0 top-1 w-10 h-10 bg-surface-container-highest rounded-full flex items-center justify-center ring-4 ring-surface z-10">
              <Calendar size={20} className="text-outline" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-start">
                <h3 className="font-headline font-bold text-on-surface leading-tight">Dose Adjustment Review</h3>
                <span className="text-[10px] font-bold text-outline bg-surface-container-high px-2 py-0.5 rounded-full uppercase tracking-wider">In 14 Days</span>
              </div>
              <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm border border-outline-variant/10">
                <p className="text-sm text-on-surface-variant leading-relaxed">Virtual consultation with Dr. Aris to review the efficacy of current dosage and potential titration.</p>
              </div>
            </div>
          </div>

          <div className="relative pl-12">
            <div className="absolute left-0 top-1 w-10 h-10 bg-secondary-container rounded-full flex items-center justify-center ring-4 ring-surface z-10">
              <Verified size={20} className="text-secondary" />
            </div>
            <div className="space-y-2 opacity-80">
              <div className="flex justify-between items-start">
                <h3 className="font-headline font-bold text-on-surface leading-tight">Foundation Established</h3>
                <span className="text-[10px] font-bold text-secondary-dim bg-secondary-container/50 px-2 py-0.5 rounded-full uppercase tracking-wider">Aug 12</span>
              </div>
              <div className="bg-surface-container-low rounded-xl p-4">
                <p className="text-sm text-on-surface-variant leading-relaxed">Successful completion of the baseline cognitive assessment and first titration phase.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-12">
        <button className="w-full h-14 bg-gradient-to-br from-primary to-[#618985] text-white font-headline font-semibold rounded-xl shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-all">
          <PlusCircle size={20} />
          Log Side Effect or Observation
        </button>
      </section>
    </motion.div>
  );
};

const InsightsView: FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-28 px-6 pb-32 max-w-2xl mx-auto space-y-8"
    >
      <section className="space-y-1">
        <h2 className="text-3xl font-bold tracking-tight text-on-surface">Your Day at a Glance</h2>
        <p className="text-on-surface-variant">Neutral insights based on today&apos;s signals.</p>
      </section>

      <div className="grid grid-cols-1 gap-4">
        <div className="bg-surface-container-low rounded-xl p-6 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary-container text-primary">
              <Pill size={24} />
            </div>
            <h3 className="font-semibold text-lg">Medication Insight</h3>
          </div>
          <div className="space-y-3">
            <p className="text-on-surface leading-relaxed">Based on your responses, not taking your meds as prescribed is not suggested. Here&apos;s what can happen:</p>
            <ul className="space-y-2">
              {[
                'Increased difficulty with executive function and task initiation.',
                'Potential for emotional dysregulation or irritability.',
                'A decrease in working memory capacity throughout the day.'
              ].map((text, i) => (
                <li key={i} className="flex items-start gap-3 text-on-surface-variant text-sm">
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-outline-variant flex-shrink-0"></span>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant/10 flex flex-col justify-between min-h-[180px]">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-tertiary-container text-tertiary">
              <Moon size={24} />
            </div>
            <h3 className="font-semibold">Sleep Cycle</h3>
          </div>
          <p className="text-on-surface text-sm leading-relaxed">
            You are getting <span className="font-bold text-error">&lt; 6hrs</span> of sleep. That is affecting your task completion by roughly <span className="font-semibold">40%</span>.
          </p>
          <div className="mt-4 h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
            <div className="h-full bg-error-container w-[45%] rounded-full"></div>
          </div>
        </div>
      </div>

      <section className="space-y-4">
        <h3 className="text-lg font-semibold px-1">Is there anything you want to communicate to your provider?</h3>
        <div className="relative">
          <textarea
            className="w-full bg-surface-container-highest border-none rounded-xl p-4 text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/20 transition-all resize-none"
            placeholder="Describe how you're feeling or any specific struggles today..."
            rows={4}
          ></textarea>
          <div className="absolute bottom-3 right-3 flex gap-2">
            <Mic size={18} className="text-outline cursor-pointer" />
            <Paperclip size={18} className="text-outline cursor-pointer" />
          </div>
        </div>
      </section>

      <button className="w-full py-4 bg-gradient-to-br from-primary to-primary-dim text-white rounded-xl font-semibold tracking-wide shadow-lg flex items-center justify-center gap-3 active:scale-95 transition-all">
        <Share2 size={20} />
        Add to Provider Log
      </button>
    </motion.div>
  );
};

const ScheduleView: FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-24 px-6 pb-32 space-y-8 max-w-md mx-auto"
    >
      <section className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h2 className="font-headline font-semibold text-xl text-on-surface">April 2026</h2>
          <div className="flex gap-4">
            <ChevronLeft className="text-outline cursor-pointer" />
            <ChevronRight className="text-outline cursor-pointer" />
          </div>
        </div>
        <div className="bg-surface-container-low rounded-xl p-4">
          <div className="grid grid-cols-7 gap-2 text-center mb-2">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => (
              <span key={d} className="font-headline text-[10px] uppercase tracking-widest text-outline">{d}</span>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-y-3">
            {Array.from({ length: 30 }).map((_, i) => (
              <div key={i} className={`flex flex-col items-center py-1 relative ${i < 5 ? 'opacity-20' : ''}`}>
                <span className={`text-sm ${i === 10 ? 'font-bold text-primary' : 'font-medium'}`}>{i + 1}</span>
                {i === 10 && <div className="absolute -top-1 w-8 h-8 bg-primary/10 rounded-lg -z-0"></div>}
                {(i === 6 || i === 12) && <div className="w-1 h-1 bg-primary rounded-full mt-1"></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="font-headline font-medium text-lg px-2">New Reminder</h3>
        <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm space-y-5">
          <div className="space-y-1">
            <label className="font-headline text-xs text-outline-variant font-medium ml-1">Title</label>
            <input className="w-full bg-surface-container-high border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary/20 text-on-surface placeholder:text-outline/50 outline-none" placeholder="What needs doing?" type="text" />
          </div>
          <div className="space-y-1">
            <label className="font-headline text-xs text-outline-variant font-medium ml-1">Type</label>
            <div className="flex p-1 bg-surface-container-high rounded-xl">
              <button className="flex-1 font-headline text-xs py-2 rounded-lg bg-surface-container-lowest shadow-sm text-primary font-semibold">Medication</button>
              <button className="flex-1 font-headline text-xs py-2 rounded-lg text-outline">Appointment</button>
            </div>
          </div>
          <button className="w-full py-4 rounded-xl bg-gradient-to-br from-primary to-primary-container text-white font-headline font-semibold shadow-lg active:scale-95 transition-all">
            Save Reminder
          </button>
        </div>
      </section>
    </motion.div>
  );
};

const TeamView: FC = () => {
  const [activePreview, setActivePreview] = useState<SessionNotesPreviewId | null>(null);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -16 }}
        className="pt-28 px-6 pb-32 max-w-2xl mx-auto space-y-6"
      >
        <section className="space-y-2">
          <h1 className="font-headline text-3xl font-extrabold tracking-tight text-primary">Your Care Network</h1>
          <p className="max-w-xl text-on-surface-variant leading-relaxed">
            Prepare for your sessions with personalized clinical notes generated from your daily ADHD
            signals and symptom logs.
          </p>
        </section>

        <section className="space-y-6">
          <div className="rounded-[2rem] bg-surface-container-low p-5 sm:p-6 shadow-sm transition-colors hover:bg-surface-container-high">
            <div className="flex flex-col gap-5 sm:flex-row">
              <div className="relative h-20 w-20 overflow-hidden rounded-2xl bg-surface-container-highest">
                <Image
                  src="https://picsum.photos/seed/julian-vance/240/240"
                  alt="Dr. Julian Vance"
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>

              <div className="flex-1 space-y-3">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h2 className="font-headline text-2xl font-bold text-on-surface">Dr. Julian Vance</h2>
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">Psychiatrist</p>
                  </div>
                  <span className="w-fit rounded-full bg-secondary-container px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-on-secondary-container">
                    Medication
                  </span>
                </div>

                <p className="text-sm italic leading-relaxed text-on-surface-variant">
                  Focus: ADHD medication check-ins and physiological symptom tracking.
                </p>

                <div className="space-y-2 pt-1">
                  <button
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-primary to-primary-dim px-4 py-3 font-headline font-semibold text-white shadow-[0_16px_28px_rgba(62,102,98,0.16)] transition-transform active:scale-[0.98]"
                    onClick={() => setActivePreview('julian')}
                    type="button"
                  >
                    <CheckCircle2 size={18} />
                    Preview Session Notes
                  </button>
                  <p className="text-center text-[10px] italic text-outline">
                    Prototype summary using mock medication-log and symptom-tracking data.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border-l-4 border-primary bg-surface-container-low p-5 shadow-sm transition-colors hover:bg-surface-container-high">
            <div className="flex gap-4">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-surface-container-highest">
                <Image
                  src="https://picsum.photos/seed/sarah-mitchell/220/220"
                  alt="Sarah Mitchell"
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>

              <div className="space-y-1">
                <h2 className="font-headline text-xl font-bold text-on-surface">Sarah Mitchell</h2>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">ADHD Coach</p>
                <p className="text-sm leading-relaxed text-on-surface-variant">
                  Focus: Current strategies, executive function tools, and present-day goals.
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2">
              <button
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-surface-container-highest px-4 py-3 font-medium text-on-surface transition-colors hover:bg-surface-container"
                onClick={() => setActivePreview('sarah')}
                type="button"
              >
                <BookOpen size={18} />
                Preview Session Notes
              </button>
              <p className="px-1 text-[10px] italic text-outline">
                Prototype summary using mock daily-task, energy, and follow-through data.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-[1.75rem] bg-surface-container-low p-5 shadow-sm">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-tertiary-container text-tertiary">
                    <BookOpen size={20} />
                  </div>
                  <div>
                    <h3 className="font-headline text-lg font-bold text-on-surface">Marcus Thorne</h3>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-tertiary">Counsellor</p>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-on-surface-variant">
                  Focus: Past history, emotional regulation, and talk therapy sessions.
                </p>
              </div>

              <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-outline-variant px-4 py-3 text-sm font-medium text-on-surface-variant transition-colors hover:bg-surface-container-highest">
                <Lightbulb size={16} />
                Prepare Notes
              </button>
            </div>

            <div className="flex flex-col justify-between rounded-[1.75rem] bg-surface-container-low p-5 shadow-sm">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-container text-primary">
                    <Heart size={20} />
                  </div>
                  <div>
                    <h3 className="font-headline text-lg font-bold text-on-surface">Dr. Elena Rodriguez</h3>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Primary Care</p>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-on-surface-variant">
                  Focus: General health check-ups and physical well-being tracking.
                </p>
              </div>

              <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-outline-variant px-4 py-3 text-sm font-medium text-on-surface-variant transition-colors hover:bg-surface-container-highest">
                <Calendar size={16} />
                View Summary
              </button>
            </div>
          </div>
        </section>

        <button className="flex w-full flex-col items-center justify-center gap-2 rounded-[1.75rem] border-2 border-dashed border-outline-variant px-6 py-8 text-outline transition-colors hover:border-primary hover:text-primary">
          <PlusCircle size={28} />
          <span className="font-headline text-lg font-semibold">Add Specialist to Team</span>
        </button>
      </motion.div>

      <SessionNotesModal previewId={activePreview} onClose={() => setActivePreview(null)} />
    </>
  );
};

// --- Main App ---

export default function App() {
  const [view, setView] = useState<View>('home');

  return (
    <div className="min-h-screen bg-surface selection:bg-primary-container">
      <Header title={VIEW_TITLES[view]} />

      <main>
        <AnimatePresence mode="wait">
          {view === 'home' && <HomeView key="home" setView={setView} />}
          {view === 'log' && <LogView key="log" onComplete={() => setView('insights')} />}
          {view === 'roadmap' && <RoadmapView key="roadmap" />}
          {view === 'insights' && <InsightsView key="insights" />}
          {view === 'schedule' && <ScheduleView key="schedule" />}
          {view === 'team' && <TeamView key="team" />}
        </AnimatePresence>
      </main>

      <BottomNav activeView={view} setView={setView} />

      {/* Floating Action Button for Home */}
      {view === 'home' && (
        <button
          onClick={() => setView('log')}
          className="fixed right-6 bottom-28 w-16 h-16 bg-primary text-white rounded-2xl shadow-ambient flex items-center justify-center active:scale-90 transition-transform z-40"
        >
          <PlusCircle size={32} />
        </button>
      )}
    </div>
  );
}
