"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { loadLocalProgress, type LocalProgressState } from "@/lib/sync/localProgress";
import { computeOverviewStats, type OverviewStats } from "@/lib/stats/overview";
import { useAccount } from "@/lib/auth/useAccount";
import { useSessions } from "@/lib/sessions/useSessions";
import { sessionUrl } from "@/lib/sessions/nav";
import { ModeCard, Tile } from "./ModeCard";
import { PatternTiles } from "@/components/sessions/PatternTiles";
import { useReviews } from "@/lib/flashcards/useReviews";
import { cardsFor } from "@/lib/content/cards";
import { dailyQueue, estimatedRetention } from "@/lib/flashcards/srs";
import { usePracticeStreak } from "@/lib/practice/usePracticeStreak";
import { streakMessage } from "@/lib/practice/streak";
import { chooseLanguage, useSavedLanguage } from "@/lib/lang/useLanguage";
import { DEFAULT_LANG, withLang } from "@/lib/lang";
import { LanguageChooser } from "@/components/lang/LanguageChooser";
import { LanguageSwitch } from "@/components/lang/LanguageSwitch";
import { AppNav } from "@/components/nav/AppNav";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/PageHeader";

/** Today: where to go next. One clear main action, your streak, and a short map of everything else. */
export function HomeScreen() {
  const { account, loading: accountLoading } = useAccount();
  const { lang: saved, ready: languageReady } = useSavedLanguage();
  const lang = saved ?? DEFAULT_LANG;
  const { streak, practisedToday } = usePracticeStreak(lang);
  const { snapshot } = useSessions();
  const { reviews } = useReviews(lang);
  const [guestProgress, setGuestProgress] = useState<LocalProgressState | null>(null);
  const [accountStats, setAccountStats] = useState<OverviewStats | null>(null);

  useEffect(() => {
    // localStorage doesn't exist during SSR; reading it in an effect (not a
    // lazy useState initializer) is deliberate so the server-rendered and
    // first-client-render markup match, avoiding a hydration mismatch.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setGuestProgress(loadLocalProgress());
  }, []);

  useEffect(() => {
    if (!account) return;
    let cancelled = false;
    fetch("/api/stats")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data) setAccountStats(data.overall);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [account]);

  const stats = account
    ? accountStats
    : guestProgress
      ? computeOverviewStats(guestProgress.progressByKey, guestProgress.lifetimeScore, guestProgress.totalCorrect, guestProgress.totalWrong)
      : null;

  // First launch: ask which language to learn before anything else. No Dutch is shown first to someone who wants French.
  if (!languageReady) return <div className="mx-auto min-h-dvh w-full max-w-lg px-5 py-8"><p className="text-muted" role="status">Loading…</p></div>;
  if (!saved) return <LanguageChooser onChoose={chooseLanguage} />;
  const dutch = lang === DEFAULT_LANG;

  const resume = snapshot.lastOpened ? snapshot.sessions.find((s) => s.id === snapshot.lastOpened!.id && s.status === "active" && s.lang === lang) : undefined;
  const activeCount = snapshot.sessions.filter((s) => s.status === "active").length;
  const todayQueue = dutch ? dailyQueue(cardsFor(lang).filter(card => card.collection !== "grammar" && (card.cefr === "A2" || card.cefr === "B1")), reviews) : null;
  const recallEstimate = dutch ? estimatedRetention(Object.values(reviews)) : null;

  return (
    <main className="page-pad mx-auto flex min-h-dvh w-full max-w-lg flex-col gap-7 px-5 pt-6" data-lang={lang}>
      <header className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="DutchTap home">
          <span aria-hidden className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-lg font-black text-white shadow-[0_6px_14px_rgb(194_65_12/.3)]">D</span>
          <span className="text-lg font-bold tracking-tight">DutchTap</span>
        </Link>
        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitch lang={lang} onSwitch={chooseLanguage} />
          {!accountLoading && (
            <Link href="/account" className="btn !min-h-10 !gap-1.5 !rounded-full !px-3 whitespace-nowrap">
              <Icon name="user" className="h-4 w-4" />
              {account ? account.username : "Log in"}
            </Link>
          )}
        </div>
      </header>

      <section aria-label="Today" className="card-ink flex flex-col gap-5 p-6">
        <div>
          <p className="eyebrow !text-white/60">{practisedToday ? "Nice work today" : "Today"}</p>
          <h1 className="mt-2 text-[1.75rem] font-bold leading-tight tracking-tight">
            {dutch ? "Your Dutch practice for today" : resume ? resume.name : activeCount > 0 ? "Pick up where you left off" : "Ready to practise?"}
          </h1>
          <p className="mt-2 text-[0.9375rem] leading-relaxed text-white/75">
            {dutch && todayQueue
              ? `${todayQueue.dueTotal} reviews due · ${todayQueue.newTotal} new sentences available. Start with ${todayQueue.due.length} reviews and up to ${todayQueue.newCards.length} new cards.`
              : resume
                ? `Continue ${snapshot.lastOpened!.mode} — your place is saved.`
                : activeCount > 0 ? `You have ${activeCount} active sessions.` : "Start a fixed session to learn and practise sentences."}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={dutch ? "/today" : resume ? sessionUrl(resume.id, snapshot.lastOpened!.mode) : withLang("/flashcards", lang)}
            className="btn btn-primary !min-h-12 !px-5 text-base"
            data-testid="today-primary"
          >
            {dutch ? "Start today's reviews" : resume ? "Continue" : activeCount > 0 ? "Open my sessions" : "Start a session"}
            <Icon name="chevron" className="h-4 w-4" />
          </Link>
          <p data-testid="streak" className="flex items-center gap-2 text-sm text-white/80">
            <Icon name="flame" className={`h-5 w-5 ${streak > 0 ? "text-orange-400" : "text-white/40"}`} filled={streak > 0} />
            <span>{streakMessage(streak, practisedToday)}</span>
          </p>
        </div>
      </section>

      {dutch && recallEstimate !== null && <p className="text-center text-sm text-muted">Estimated recall: {recallEstimate}% · a model estimate, not a test score.</p>}

      {dutch && resume && <Link href={sessionUrl(resume.id,snapshot.lastOpened!.mode)} className="text-center text-sm font-semibold text-accent">Resume your {snapshot.lastOpened!.mode} session →</Link>}

      {dutch && stats && stats.wordsSeen > 0 && (
        <dl className="grid grid-cols-3 gap-3 text-center" aria-label="Your numbers">
          {[
            [stats.wordsSeen, "words seen"],
            [stats.conceptsMastered, "mastered"],
            [`${stats.accuracy}%`, "accuracy"],
          ].map(([value, label]) => (
            <div key={label} className="card-flat px-3 py-3.5">
              <dd className="text-xl font-bold tracking-tight">{value}</dd>
              <dt className="mt-0.5 text-xs text-muted">{label}</dt>
            </div>
          ))}
        </dl>
      )}

      {dutch && stats && stats.weakConcepts > 0 && (
        <Link href="/game/weak-review" className="btn btn-primary w-full !min-h-14 text-base">
          Review weak words ({stats.weakConcepts})
        </Link>
      )}

      <Section title="Learn sentences">
        <p className="mb-3 text-sm text-muted">One place for your flashcard collections, fixed sessions, speaking, and word-order quizzes.</p>
        <div className="flex flex-col gap-3">
          {dutch && <ModeCard href="/flashcards?new=dutchnova_1:all" icon="book" title="DutchNova · Real conversations" subtitle="250 everyday and workplace situations with why-first grammar explanations." example="We moeten nog even naar de supermarkt." />}
          <ModeCard href={withLang("/flashcards", lang)} icon="practise" title="My flashcard sessions" subtitle="Choose Everyday, Dutch at Work, DutchNova or Grammar, then Study → Speak → Quiz with the same cards." />
        </div>
      </Section>

      {dutch ? <>
        <Section title="Quick grammar games">
          <p className="mb-3 text-sm text-muted">Short adaptive games. Words you know come back less; mistakes return sooner.</p>
          <div className="grid grid-cols-2 gap-3">
            <Tile href="/game/article" icon="spark" title="De or Het" hint="558 everyday + work nouns" />
            <Tile href="/game/demonstrative" icon="spark" title="Deze · Dit · Die · Dat" hint="same noun bank" />
            <Tile href="/game/past" icon="spark" title="Past tense" hint="ga → ging · ben → was" />
            <Tile href="/game/adjective" icon="spark" title="Adjective Ending" hint="-e / –" />
          </div>
        </Section>
        <details className="card-flat rounded-2xl p-4">
          <summary className="cursor-pointer text-base font-bold">More practice & grammar lessons</summary>
          <p className="mt-2 text-sm text-muted">Open these when you want a specific grammar lesson, mixed practice, or a vocabulary reference.</p>
          <div className="mt-4 flex flex-col gap-3">
            <PatternTiles reviews={reviews} />
            <ModeCard href="/grammar/path" icon="book" title="A2 → B2 grammar path" subtitle="Follow the recommended stages while keeping advanced grammar unlocked." />
            <ModeCard href="/dictation" icon="mic" title="Listening & dictation" subtitle="Hear a recorded sentence, type it, and get objective spelling feedback." />
            <ModeCard href="/grammar/mixed" icon="puzzle" title="Mixed grammar" subtitle="Choose a natural sentence without a grammar hint." />
            <ModeCard href="/learn?topic=mixed" icon="mic" title="Think in Dutch" subtitle="Speak or write a response to a real-life situation." />
            <ModeCard href="/game/weak-review" icon="spark" title="Review weak words" subtitle="Revisit the noun patterns you found hard." />
            <ModeCard href={withLang("/vocabulary",lang)} icon="book" title="Vocabulary" subtitle="Look up words from your sentence collections." />
          </div>
        </details>
      </> : <ModeCard href={withLang("/vocabulary",lang)} icon="book" title="Vocabulary" subtitle="Explore useful words and phrases." />}

      <Link href={withLang("/stats", lang)} className="text-center text-sm font-semibold text-muted underline decoration-border underline-offset-4">
        View full stats
      </Link>
      <AppNav lang={lang} />
    </main>
  );
}
