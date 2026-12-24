import type { CourseId } from '../core/courses/progress.ts'
/**
 * Kurstexte für Sprachen ohne eigene Kursaufnahme (es, it, pt; 24.12.2026).
 * Stufe 1 folgt der englischen Tonspur (Standard für diese Sprachen); Stufe 2 ist in der Sprache selbst angelegt.
 * Lokal übersetzt aus der englischen und französischen Fassung; muttersprachliche Endprüfung offen.
 */
type Strings<K extends string> = Record<K, string>
export interface CourseTextCourse { title: string; purpose: string; limit: string; steps: string[]; example: string; explanation: string; prompt: string; criteria: string[]; transfer: string; ownCriteria?: string[] }
export interface CourseText {
  courses: Record<CourseId, CourseTextCourse>
  advancedReview: [string, string, string]
  advanced: Record<CourseId, [string, string, string]>
  courseUi: Record<string, string>
  stages: Strings<'learn' | 'recall' | 'compare' | 'done'>
  stageUi: { label: string; names: [string, string, string]; locked: string; hint: string; own: string; criteria: [string, string, string]; saved: string }
  mediaUi: Strings<'title' | 'listen' | 'read' | 'audio' | 'auto' | 'speed' | 'transcript' | 'note' | 'draft' | 'failed' | 'saveFailed' | 'captions' | 'intro' | 'example' | 'exercise' | 'credits'>
  chapters: [string, string, string, string]
  coaches: Strings<'title' | 'mode' | 'standard' | 'global' | 'custom' | 'all' | 'inherit' | 'note' | 'saved' | 'failed' | 'loadFailed' | 'retry' | 'portrait'>
  videoCopy: Strings<'illustratedNote' | 'failed' | 'format' | 'audio' | 'video' | 'note'>
  nav: Strings<'previous' | 'next' | 'previousShort' | 'nextShort' | 'autoplay' | 'autoplayHint' | 'full' | 'leave' | 'portrait' | 'landscape' | 'tap'>
  here: Strings<'here' | 'resume' | 'elsewhere' | 'back' | 'next' | 'nextCourse'>
  downloadVideo: Strings<'remove' | 'ready' | 'network'>
  download: Strings<'download' | 'cancel' | 'remove' | 'ready' | 'network' | 'failed' | 'paused'>
  illustration: {
    labels: { title: string; meaning: string[]; verbatim: string[]; recall: string[]; spaced: string[]; groups: string[]; explain: string[]; loci: string[]; keyword: string[]; word: string[]; number: string[]; mixed: string[] }
    practicePictures: Strings<'recall' | 'later' | 'hard' | 'fix' | 'reliable' | 'extend' | 'spacing'>
    textPictures: { ideas: string[]; meaning: string; verbatim: string; links: string }
    keywordBridge: { roles: string[]; scene: string; note: string }
    reconstruction: Strings<'word' | 'reverse' | 'note'>
    groupedItems: string[][]
  }
  verbatim: Strings<'title' | 'note' | 'missing' | 'extra' | 'same' | 'long'>
  intro: Strings<'title' | 'text' | 'open' | 'close' | 'transcript' | 'credits' | 'missing'>
  inline: Strings<'videoDuration' | 'audio' | 'practiceTime' | 'courseVoice' | 'missingRecording' | 'exercisesPractised' | 'interleavedNote' | 'stepTitle'>
  /** Untertitel zur englischen Einführung des Coachs, gleiche Reihenfolge wie deren Cues. */
  introSubtitles: string[]
}
