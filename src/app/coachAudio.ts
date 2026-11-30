import type { CourseNarration } from '../i18n/courseNarrations.ts'
import type { CourseVideo } from '../i18n/courseVideos.ts'

/**
 * What the course player may play. Deliberately takes no library or story pack:
 * those carry the old Piper voice (thorsten/joe/tom). If the selected coach has no
 * recording for this course and language, the result is `missing` and the player
 * shows an error instead of a substitute voice (user decision, 2026-11-25).
 */
export type CoachAudio =
  | { kind:'video'; src:string; download:CourseVideo }
  | { kind:'narration'; src:string; download:CourseNarration }
  | { kind:'missing' }

export function coachAudio(narration:CourseNarration|undefined,video:CourseVideo|undefined,playingVideo:boolean):CoachAudio {
  if(playingVideo&&video)return {kind:'video',src:video.src,download:video}
  if(narration)return {kind:'narration',src:narration.src,download:narration}
  return {kind:'missing'}
}
