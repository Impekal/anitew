import { expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { coachAudio } from '../../src/app/coachAudio.ts'
import { courseNarration } from '../../src/i18n/courseNarrations.ts'
import { courseLibraryMedia } from '../../src/i18n/courseLibraryMedia.ts'
import { storyMedia } from '../../src/i18n/storyMedia.ts'
import { COACH_IDS } from '../../src/core/courses/coaches.ts'
import type { CourseId } from '../../src/core/courses/progress.ts'

// User decision 2026-11-25: a missing coach recording is a visible error, never the
// old Piper voice (library and story packs). These tests turn red if the fallback returns.

const COURSES=['story-method',...Object.keys(courseLibraryMedia)] as CourseId[]
const LANGUAGES=['de','en','fr'] as const
const piperSources=new Set<string>([
  ...Object.values(storyMedia.packs).map(pack=>pack.src),
  ...Object.values(courseLibraryMedia).flatMap(packs=>Object.values(packs).flatMap(pack=>'src' in pack?[pack.src]:[])),
])

it('knows the Piper sources it must never play',()=>{
  // Control with a known value: the story pack is the documented Piper thorsten track.
  expect(piperSources.has('/course-media/story/de.m4a')).toBe(true)
  // 3 story packs + 3 library tracks per legacy course; the two courses added on 2026-11-30 have no Piper audio.
  expect(piperSources.size).toBeGreaterThanOrEqual(3+3*(COURSES.length-1-2))
})

it('never selects a library or story (Piper) source for any course, language and coach',()=>{
  let checked=0
  for(const course of COURSES)for(const language of LANGUAGES)for(const coach of [...COACH_IDS,null]){
    const audio=coachAudio(courseNarration(course,language,coach),undefined,false)
    if(audio.kind!=='missing'){
      expect(piperSources.has(audio.src),`${course}/${language}/${coach}`).toBe(false)
      expect(piperSources.has(audio.download.src)).toBe(false)
    }
    checked++
  }
  expect(checked).toBe(COURSES.length*LANGUAGES.length*(COACH_IDS.length+1))
})

it('reports a missing recording instead of substituting one',()=>{
  expect(coachAudio(undefined,undefined,false)).toEqual({kind:'missing'})
  // A video only counts while it is actually the chosen format.
  const video={src:'/course-media/video/x.mp4'} as Parameters<typeof coachAudio>[1]
  expect(coachAudio(undefined,video,false)).toEqual({kind:'missing'})
  expect(coachAudio(undefined,video,true)).toMatchObject({kind:'video',src:'/course-media/video/x.mp4'})
})

it('lists exactly which coach recordings are still missing',()=>{
  const missing=COURSES.flatMap(course=>LANGUAGES.flatMap(language=>COACH_IDS.flatMap(coach=>
    courseNarration(course,language,coach)?[]:[`${course}/${language}/${coach}`])))
  // Every coach has a recording in every language. A new gap must be fixed with a
  // recording, never by adding it here to silence the test.
  expect(missing).toEqual([])
})

it('keeps the player wired to coachAudio only, with a visible error and no Piper credits',()=>{
  const source=readFileSync('src/app/StoryCourseMedia.tsx','utf8')
  expect(source).toMatch(/const mediaSrc=audio\.kind==='missing'\?undefined:audio\.src\n/)
  expect(source).toMatch(/const downloadAsset=audio\.kind==='missing'\?undefined:audio\.download\n/)
  expect(source).toMatch(/const audio=coachAudio\(narration,videoAsset,playingVideo\)/)
  expect(source).toContain('role="alert" className="course-media-missing"')
  // The old fallback expressions must not come back in any form.
  expect(source).not.toMatch(/narration\s*\?\?\s*library\?*\.?\[spoken\]/)
  expect(source).not.toMatch(/(pack|structure|library\[spoken\]|storyMedia\.packs\[spoken\])\.src/)
  expect(source).not.toMatch(/Piper · Deutsch|Thorsten Voice<\/a>/)
  expect(readFileSync('src/app/coachAudio.ts','utf8')).not.toMatch(/courseLibraryMedia|storyMedia/)
})
