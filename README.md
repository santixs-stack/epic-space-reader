# Outpost 13

A 12-issue interactive science comic. Open index.html in a modern browser. No install, account, server, or build step required. Use a regular browser tab for persistent progress. Clearing the site's data clears progress.

## Play

Start with The Missing Experiment. Tap Listen for the doctor's message or choose Read instead. Use the notebook anytime. Search the scene, experiment, test BOLT's theory, then put three events in order. Issues 4, 8 and 12 also have puzzle rooms. Guide BOLT by tapping neighboring tiles in the order suggested by the story. Replay solved issues to collect foil covers. My cabin holds souvenirs. Settings includes larger type, sound effects, music, reading progress and reset.

## Privacy

Progress is saved to localStorage in the current browser profile and is visible to anyone using it. The app includes no analytics, microphone access, ads or accounts. Narration sends fixed story text to the browser speech API. A device voice is preferred but the browser may provide an online voice. Reading results describe in-game choices only. Only a completed voice playback without a transcript is counted in the audio-only row.

## Development

Use Node 20 or newer for the scripted integration pass.

```sh
node integration.cjs . stress probes
```

The dependency-free test drives rendered buttons with a simulated DOM, local storage and speech. It covers all issues and retry paths. Browser checks are separate. Keep published assets together. Each story, illustration, lab and answer chain shares one zero-based issue index. New content needs a matching test scenario. The first answer in each authored choice list is the supported answer, randomized on display. The fourth recap event is false.

Three project review workflows cover implementation, end-to-end testing and defensive privacy review. Where the project is distributed as a flat checkout, run `node review-skills.cjs` to install them under .agents/skills.

## Reading and science background

- [IES reading interventions, grades 4 to 9](https://ies.ed.gov/ncee/wwc/PracticeGuide/29)
- [NASA astronaut David Wolf on finding lost objects in orbit](https://www.nasa.gov/history/SP-4225/documentation/wolf-letters/letter1.htm)

The characters and story are fictional. The return gate is imaginary. No real equipment is needed.
