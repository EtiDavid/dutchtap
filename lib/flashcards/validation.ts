import { z } from 'zod';
const scheduled = z.object({
  state:z.enum(['learning','review','relearning']),due:z.iso.datetime(),
  stability:z.number().min(.05).max(3650),difficulty:z.number().min(1).max(10),
  reps:z.number().int().nonnegative(),lapses:z.number().int().nonnegative(),lastReview:z.iso.datetime(),
});
import { hasContent } from '@/lib/content/cards';
import { SESSION_CARDS, LEVELS } from './engine';
import { LANGS } from '@/lib/lang';
const ids = new Set(SESSION_CARDS.map(c=>c.id));
const count = z.number().int().nonnegative().max(1_000_000);
export const reviewSchema = z.object({
  id: z.string().refine(id=>ids.has(id)), level: z.enum(LEVELS), masteredCount: count, seen: count,
  quizCorrect: count, quizWrong: count, quizStreak: count, updatedAt: z.iso.datetime(), srs: scheduled.optional(),
});
export const reviewsSchema = z.record(z.string(),reviewSchema).refine(records=>Object.entries(records).every(([id,r])=>id===r.id));
/** `lang` is optional only so that requests from before French existed (Dutch) keep working; an unknown language is rejected. */
export const syncSchema = z.object({lang: z.enum(LANGS).optional(), records: z.array(reviewSchema).max(SESSION_CARDS.length)}).refine(data => data.records.every(record => hasContent(data.lang ?? 'nl', record.id)), 'Card is unavailable in this language');
