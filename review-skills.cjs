// Creates the project's three independent review workflows locally. Keeps existing files.
const fs = require('node:fs'), path = require('node:path');
const skills = {
  "outpost-integration": "---\nname: outpost-integration\ndescription: Exercise Outpost 13 as an independent integration tester across complete reading and puzzle flows.\n---\nPrefer end-to-end play over isolated function tests. Run the existing tests when available, then independently exercise the actual entry point, button events, incorrect paths, audio fallback, notebook, reload, completion, foil and replay. Use temporary saves, never a player's real progress. Exercise all issues and include touch-sized portrait and landscape when browser access permits. If unavailable use a DOM harness and state its limits. Derive expectations from the stories rather than accepting answer keys. Document steps, failures and untested surfaces. Leave project files unchanged unless asked to add coverage.\n",
  "outpost-security": "---\nname: outpost-security\ndescription: Review the Outpost 13 static game for child privacy, safe local storage and release hygiene.\n---\nIndependently inventory runtime data flows, external requests, browser permissions, dependencies and release contents. Trace saved data to markup and controls, checking schema, bounds, data minimization and resilience to invalid or unavailable storage. Verify the distribution excludes project secrets, personal records and development files. Use local defensive inspection and synthetic fixtures only. Report evidence and proportionate mitigations, separating limitations from findings. Do not publish, modify files, access user data or probe remote services.\n",
  "outpost-review": "---\nname: outpost-review\ndescription: Perform a skeptical independent code and content review of Outpost 13 changes before release.\n---\nRead the current diff and the game path from opening an issue through saving it. Trace each state transition on paper, including returning to the shelf, resuming and replaying. Cross-check the story against each answer, diagram, experiment and result. Challenge hidden assumptions about screen size, input, voice and reading mode. Prioritize reproducible correctness and learning failures over preferences. Report severity, file, reproduction and smallest practical fix. Distinguish observed failures from hypotheses. Review without edits unless asked for fixes.\n"
};
for(const [name, body] of Object.entries(skills)){
 const dir=path.join(__dirname,'.agents','skills',name);
 fs.mkdirSync(dir,{recursive:true});
 const file=path.join(dir,'SKILL.md');
 if(!fs.existsSync(file)) fs.writeFileSync(file,body,{flag:'wx'});
 console.log(file);
}
