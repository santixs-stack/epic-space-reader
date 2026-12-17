# Outpost 13

A 12-issue interactive science comic. Open index.html in a modern browser. No install, account, server, or build step required. Use a regular browser tab for persistent progress. Clearing the site's data clears progress.

## Play

Start with Pickle’s Signal. Mission Control tracks the repair of each room. Use One panel for a focused view. Pin a clue while reading, then compare it with BOLT’s idea. Tap the numbered equipment in experiments, or use the named buttons. Read the first two comic pages before the radio rings. Each puzzle leads into the next part of the story. Use Read from start to revisit the pages you’ve seen so far. Tap Listen for the doctor's message or choose Read instead. Use the notebook anytime. Search the scene, experiment, test BOLT's theory, then put three events in order. Issues 4, 8 and 12 also have puzzle rooms. Guide BOLT by tapping neighboring tiles in the order suggested by the story. Replay solved issues to collect foil covers. My cabin holds souvenirs. Settings includes larger type, sound effects, music, reading progress and reset.

For a parent playthrough, open [practice mode](./?practice=1). Practice has its own in-memory progress and does not read, change or clear the regular save. Reloading starts a fresh practice session.

## Full comics

After the recap, choose Read full comic for an uninterrupted read. On the shelf, tap any solved issue to open the complete story or replay the puzzles. Reading a complete issue keeps puzzle scores unchanged. Use Previous and Next page, or the arrow keys. Read aloud narrates the current page. Opening a book from the shelf offers a bookmark when you stopped in the middle.

Read as a book opens one continuous chapter with dialogue and passages from Gran’s notebook. Completed chapters link to each other. At the end of the latest chapter, the next mission is available to play. Use Tell it your way after solving an issue to talk through a choice together. There is no recording or score for this prompt.

The season has 75 pages in 12 issues. The book uses the puzzle scenes in issues.js and extra captions in comics.js. The six new illustration sheets each cover two issues in reading order, with eight square illustrations for each issue. Story layout and reading controls are in comics.css and comics.js. The shared game and save logic is in app.js.

## Privacy

Progress and comic bookmarks are saved to localStorage in the current browser profile and are visible to anyone using it. The app includes no analytics, microphone access, ads or accounts. ElevenLabs recordings play on demand from this site. Maria Moody voices Gran, Liam voices BOLT with custom electronic processing, and Valf reads the cadet panels and recaps. Eight ElevenLabs sound effects include the page turn, the duck and the steel tap. Music still uses Web Audio. The comic reader follows the active panel. If playback fails, it stops. Settings offers Device voice as a separate reading mode that uses browser speech for the entire cast. A device voice is preferred but the browser may provide an online voice. Reading results describe in-game choices only. Only a completed voice playback without a transcript is counted in the audio-only row.

## Development

Use Node 20 or newer for the scripted integration pass.

```sh
node integration.cjs . stress probes
```

The dependency-free test drives rendered buttons with a simulated DOM, local storage and speech. It covers all issues and retry paths. Browser checks are separate. Keep the o13-*.mp3 recordings beside index.html. Keep published assets together. Each story, illustration, lab and answer chain shares one zero-based issue index. New content needs a matching test scenario. The first answer in each authored choice list is the supported answer, randomized on display. The fourth recap event is false.

Three project review workflows cover implementation, end-to-end testing and defensive privacy review. Where the project is distributed as a flat checkout, run `node review-skills.cjs` to install them under .agents/skills.

## Reading and science background

- [IES reading interventions, grades 4 to 9](https://ies.ed.gov/ncee/wwc/PracticeGuide/29)
- [NASA astronaut David Wolf on finding lost objects in orbit](https://www.nasa.gov/history/SP-4225/documentation/wolf-letters/letter1.htm)

The characters and story are fictional. The return gate is imaginary. No real equipment is needed.
