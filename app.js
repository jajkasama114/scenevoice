"use strict";

const $ = (id) => document.getElementById(id);

const SAMPLE_CHARACTERS = [
  {
    name: "Sylph",
    role: "Sky-pirate scout, afraid of heights, quick with excuses",
    pitch: 1.35,
    rate: 1.08,
    lang: "en-US",
  },
  {
    name: "Bellania",
    role: "Vice-captain, always smiling, quietly scheming",
    pitch: 0.95,
    rate: 0.88,
    lang: "en-US",
  },
];

let characters = structuredClone(SAMPLE_CHARACTERS);
let script = [];
let playing = false;

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderCharacters() {
  const wrap = $("characters");
  wrap.innerHTML = "";
  characters.forEach((character, index) => {
    const card = document.createElement("div");
    card.className = "character";
    card.innerHTML = `
      <div class="character-head">
        <strong>Character ${index + 1}</strong>
        ${characters.length > 2 ? `<button class="remove" type="button" data-remove="${index}">Remove</button>` : ""}
      </div>
      <label>Name
        <input data-field="name" data-index="${index}" value="${escapeHtml(character.name)}" />
      </label>
      <label>Personality / role
        <input data-field="role" data-index="${index}" value="${escapeHtml(character.role)}" />
      </label>
      <div class="sliders">
        <label>Pitch ${character.pitch.toFixed(2)}
          <input type="range" min="0.5" max="1.8" step="0.05" data-field="pitch" data-index="${index}" value="${character.pitch}" />
        </label>
        <label>Rate ${character.rate.toFixed(2)}
          <input type="range" min="0.6" max="1.5" step="0.05" data-field="rate" data-index="${index}" value="${character.rate}" />
        </label>
        <label>Voice lang
          <select data-field="lang" data-index="${index}">
            ${["en-US", "ja-JP", "zh-CN"].map(
              (lang) => `<option ${lang === character.lang ? "selected" : ""}>${lang}</option>`
            ).join("")}
          </select>
        </label>
      </div>`;
    wrap.appendChild(card);
  });

  wrap.querySelectorAll("[data-field]").forEach((input) => {
    input.addEventListener("input", (event) => {
      const i = Number(event.target.dataset.index);
      const field = event.target.dataset.field;
      characters[i][field] =
        field === "pitch" || field === "rate"
          ? Number(event.target.value)
          : event.target.value;
      if (field === "pitch" || field === "rate") renderCharacters();
    });
  });
  wrap.querySelectorAll("[data-remove]").forEach((button) => {
    button.addEventListener("click", () => {
      characters.splice(Number(button.dataset.remove), 1);
      renderCharacters();
    });
  });
}

function currentSettings() {
  return {
    premise: $("premise").value.trim(),
    genre: $("genre").value,
    language: $("language").value,
    tone: $("tone").value,
    lineCount: Math.min(30, Math.max(6, Number($("lineCount").value) || 14)),
    model: $("model").value.trim() || "grok-4.7",
  };
}

function sampleScript() {
  return [
    { speaker: "Narration", text: "The ledger was exactly where the tip said it would be. That should have been the first warning." },
    { speaker: "Sylph", text: "Got it. In, out, nobody saw a thing. …Why is the deck moving? Decks are not supposed to move." },
    { speaker: "Bellania", text: "Because we cast off ten minutes ago. Good evening, little scout." },
    { speaker: "Sylph", text: "You—! Since when were you standing there?!" },
    { speaker: "Bellania", text: "Since you climbed aboard. I even left the ledger somewhere easy to find. Was it too easy? I worried." },
    { speaker: "Narration", text: "She was smiling. People who set traps were not supposed to sound this considerate about them." },
    { speaker: "Sylph", text: "So it was bait. Great. Wonderful. Please tell me the punishment is not the mast. I can see the ground from here and I hate it." },
    { speaker: "Bellania", text: "No mast. I have a better idea. You found our ship, our route, and our ledger. Imagine what you could find for us." },
    { speaker: "Sylph", text: "…Are you recruiting the thief you just caught?" },
    { speaker: "Bellania", text: "I am hiring the only scout honest enough to panic out loud. The pay is good, and the hammocks are low." },
    { speaker: "Narration", text: "Low hammocks. She had done her research. That was somehow worse than the trap." },
    { speaker: "Sylph", text: "Fine. But if anyone makes me climb anything, I quit mid-air." },
    { speaker: "Bellania", text: "Noted. Welcome aboard, Sylph." },
  ];
}

const DEMO_BEATS = {
  English: [
    (a, b) => ({ speaker: "Narration", text: "It started, as these things usually do, with a plan that sounded much better in someone's head." }),
    (a, b) => ({ speaker: a.name, text: "Okay. Simple job. In, out, nobody notices. Why does nobody ever believe me when I say that?" }),
    (a, b) => ({ speaker: b.name, text: "Because you say it right before something notices you. Good evening." }),
    (a, b) => ({ speaker: a.name, text: "You were waiting for me?! Since when?" }),
    (a, b) => ({ speaker: b.name, text: "Long enough to make tea. Would you like some, or shall we pretend this is still a stealth mission?" }),
    (a, b) => ({ speaker: "Narration", text: "That smile was the real trap. The rest was just furniture." }),
    (a, b) => ({ speaker: a.name, text: "So you knew everything. Then why let me get this far?" }),
    (a, b) => ({ speaker: b.name, text: "To see what you would do. And now I have a much better offer than catching you." }),
    (a, b) => ({ speaker: a.name, text: "…This is the part where I should run, isn't it?" }),
    (a, b) => ({ speaker: b.name, text: "You could. Or you could hear the pay first." }),
    (a, b) => ({ speaker: "Narration", text: "Curiosity had ruined more plans than any guard ever had." }),
    (a, b) => ({ speaker: a.name, text: "Fine. Talk. But if this ends with me dangling off something, I am blaming you personally." }),
    (a, b) => ({ speaker: b.name, text: "Noted. Then let us begin properly." }),
    (a, b) => ({ speaker: a.name, text: "I already regret this, and we have not even started." }),
  ],
  Japanese: [
    (a, b) => ({ speaker: "Narration", text: "計画は完璧だったはずなのに、最初の一歩でだいたい崩れる。" }),
    (a, b) => ({ speaker: a.name, text: "「大丈夫、簡単な仕事だって。入って、出て、誰にも気づかれない。……なんで誰も信じてくれないんだろう」" }),
    (a, b) => ({ speaker: b.name, text: "「だいたい、その台詞の直後に気づかれるからですよ。こんばんは」" }),
    (a, b) => ({ speaker: a.name, text: "「待ってたの！？　いつから！？」" }),
    (a, b) => ({ speaker: b.name, text: "「お茶を淹れるくらいには。どうします？　まだ潜入任務のつもりで続けますか」" }),
    (a, b) => ({ speaker: "Narration", text: "その笑顔こそが本物の罠だった。あとはただの小道具だ。" }),
    (a, b) => ({ speaker: a.name, text: "「全部知ってたなら、なんでここまで泳がせたの」" }),
    (a, b) => ({ speaker: b.name, text: "「あなたが何をするか見たかったんです。それに、捕まえるよりいい提案があります」" }),
    (a, b) => ({ speaker: a.name, text: "「……ここ、逃げる場面だよね？」" }),
    (a, b) => ({ speaker: b.name, text: "「逃げてもいいですよ。報酬を聞いてからでも」" }),
    (a, b) => ({ speaker: "Narration", text: "好奇心は、どんな見張りよりも計画を壊してきた。" }),
    (a, b) => ({ speaker: a.name, text: "「わかった、聞く。でも変な目に遭ったら全部あんたのせいだから」" }),
    (a, b) => ({ speaker: b.name, text: "「承知しました。では、改めて始めましょう」" }),
    (a, b) => ({ speaker: a.name, text: "「始まる前から後悔してるんだけど」" }),
  ],
  Chinese: [
    (a, b) => ({ speaker: "Narration", text: "计划听起来总是很完美，直到真正迈出第一步。" }),
    (a, b) => ({ speaker: a.name, text: "「没问题，简单任务。进去，出来，谁都不会发现。……为什么从来没人信我这句话？」" }),
    (a, b) => ({ speaker: b.name, text: "「因为你每次说完，马上就会被人发现。晚上好。」" }),
    (a, b) => ({ speaker: a.name, text: "「你一直在等我？！从什么时候开始的？！」" }),
    (a, b) => ({ speaker: b.name, text: "「久到足够泡一壶茶。要喝吗，还是继续假装这是一次潜入任务？」" }),
    (a, b) => ({ speaker: "Narration", text: "那个笑容才是真正的陷阱，其他的不过是道具。" }),
    (a, b) => ({ speaker: a.name, text: "「你什么都知道，那为什么放我走到这一步？」" }),
    (a, b) => ({ speaker: b.name, text: "「想看看你会怎么做。而且，我有一个比抓住你更好的提议。」" }),
    (a, b) => ({ speaker: a.name, text: "「……这里是不是该逃跑了？」" }),
    (a, b) => ({ speaker: b.name, text: "「可以逃。也可以先听听报酬。」" }),
    (a, b) => ({ speaker: "Narration", text: "好奇心毁掉的计划，比任何守卫都多。" }),
    (a, b) => ({ speaker: a.name, text: "「好，我听。但要是最后倒霉，全算你的。」" }),
    (a, b) => ({ speaker: b.name, text: "「记下了。那么，正式开始吧。」" }),
    (a, b) => ({ speaker: a.name, text: "「还没开始，我已经后悔了。」" }),
  ],
};

function demoScript(settings) {
  const [a, b] = characters;
  const beats = DEMO_BEATS[settings.language] || DEMO_BEATS.English;
  const lines = [];
  for (let i = 0; i < settings.lineCount; i += 1) {
    lines.push(beats[i % beats.length](a, b));
  }
  return lines;
}

async function grokScript(settings, apiKey) {
  const cast = characters
    .map((c) => `- ${c.name}: ${c.role}`)
    .join("\n");
  const prompt = `Write a ${settings.genre} light-novel scene in ${settings.language}.
Premise: ${settings.premise}
Tone: ${settings.tone}
Cast:
${cast}

Rules:
- Exactly ${settings.lineCount} lines.
- Dialogue-driven: mostly spoken lines, short narration beats, one speaker per line.
- Ground text reads like the protagonist's live consciousness, not a summary.
- Include natural tsukkomi / comedic pushback where it fits.
- Keep it suitable for a general audience.
Return ONLY valid JSON: {"lines":[{"speaker":"Name or Narration","text":"..."}]}`;

  const response = await fetch("https://api.x.ai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: settings.model,
      messages: [
        { role: "system", content: "You are a light-novel scene writer who returns strict JSON." },
        { role: "user", content: prompt },
      ],
      temperature: 0.85,
    }),
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Grok API returned ${response.status}. ${detail.slice(0, 220)}`);
  }
  const data = await response.json();
  const content = data?.choices?.[0]?.message?.content || "";
  const jsonText = content.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
  const parsed = JSON.parse(jsonText);
  if (!Array.isArray(parsed.lines) || parsed.lines.length === 0) {
    throw new Error("Grok returned JSON without a lines array.");
  }
  return parsed.lines.map((line) => ({
    speaker: String(line.speaker || "Narration"),
    text: String(line.text || ""),
  })).filter((line) => line.text);
}

function renderScript(modeLabel) {
  $("modeLabel").textContent = modeLabel;
  const wrap = $("script");
  wrap.innerHTML = script.map((line, index) => `
    <div class="line ${line.speaker === "Narration" ? "narration" : ""}" data-line="${index}">
      <div class="speaker">${escapeHtml(line.speaker)}</div>
      <p>${escapeHtml(line.text)}</p>
    </div>`).join("");

  const dialogue = script.filter((line) => line.speaker !== "Narration");
  const totalChars = script.reduce((sum, line) => sum + line.text.length, 0) || 1;
  const dialogueChars = dialogue.reduce((sum, line) => sum + line.text.length, 0);
  const avg = Math.round(totalChars / Math.max(1, script.length));
  const speakers = new Set(dialogue.map((line) => line.speaker)).size;
  $("stats").innerHTML = `
    <div class="stat"><b>${script.length}</b><span>lines</span></div>
    <div class="stat"><b>${Math.round((dialogueChars / totalChars) * 100)}%</b><span>dialogue</span></div>
    <div class="stat"><b>${avg}</b><span>avg chars / line</span></div>
    <div class="stat"><b>${speakers}</b><span>speakers</span></div>`;
}

function setStatus(message, isError = false) {
  const el = $("status");
  el.textContent = message;
  el.classList.toggle("error", isError);
}

async function generate() {
  const settings = currentSettings();
  if (!settings.premise) {
    setStatus("Write a scene premise first.", true);
    return;
  }
  if (characters.some((c) => !c.name.trim())) {
    setStatus("Every character needs a name.", true);
    return;
  }
  stopVoices();
  const button = $("generate");
  button.disabled = true;
  const apiKey = $("apiKey").value.trim();
  try {
    if (apiKey) {
      setStatus(`Asking ${settings.model} to write the scene…`);
      script = await grokScript(settings, apiKey);
      renderScript(`Generated with Grok (${settings.model}) via the xAI API.`);
      setStatus("Done. Press Play voices to hear the cast.");
    } else {
      setStatus("No API key entered — using the offline demo generator.");
      await new Promise((resolve) => setTimeout(resolve, 350));
      script = demoScript(settings);
      renderScript("Demo mode (local generator). Add an xAI API key to generate with Grok.");
      setStatus("Demo scene ready. Press Play voices to hear the cast.");
    }
  } catch (error) {
    setStatus(`${error.message} Falling back to demo mode.`, true);
    script = demoScript(settings);
    renderScript("Demo mode fallback after a Grok API error.");
  } finally {
    button.disabled = false;
  }
}

function voiceFor(character) {
  const voices = window.speechSynthesis?.getVoices() || [];
  return (
    voices.find((voice) => voice.lang === character.lang) ||
    voices.find((voice) => voice.lang?.startsWith(character.lang.slice(0, 2))) ||
    voices[0]
  );
}

function playVoices() {
  if (!("speechSynthesis" in window)) {
    setStatus("This browser does not support speech synthesis.", true);
    return;
  }
  stopVoices();
  playing = true;
  let index = 0;
  const next = () => {
    if (!playing || index >= script.length) {
      playing = false;
      document.querySelectorAll(".line.playing").forEach((el) => el.classList.remove("playing"));
      return;
    }
    const line = script[index];
    document.querySelectorAll(".line.playing").forEach((el) => el.classList.remove("playing"));
    const el = document.querySelector(`[data-line="${index}"]`);
    el?.classList.add("playing");
    el?.scrollIntoView({ behavior: "smooth", block: "nearest" });

    const character =
      characters.find((c) => c.name === line.speaker) ||
      { pitch: 0.9, rate: 0.95, lang: "en-US" };
    const utterance = new SpeechSynthesisUtterance(
      line.text.replace(/[「」"]/g, "")
    );
    utterance.pitch = character.pitch;
    utterance.rate = character.rate;
    utterance.lang = character.lang;
    const voice = voiceFor(character);
    if (voice) utterance.voice = voice;
    utterance.onend = () => { index += 1; next(); };
    utterance.onerror = () => { index += 1; next(); };
    window.speechSynthesis.speak(utterance);
  };
  next();
}

function stopVoices() {
  playing = false;
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  document.querySelectorAll(".line.playing").forEach((el) => el.classList.remove("playing"));
}

function toMarkdown() {
  const settings = currentSettings();
  const cast = characters.map((c) => `- **${c.name}** — ${c.role}`).join("\n");
  const body = script
    .map((line) => line.speaker === "Narration" ? line.text : `**${line.speaker}:** ${line.text}`)
    .join("\n\n");
  return `# SceneVoice script\n\n**Premise:** ${settings.premise}\n\n**Genre:** ${settings.genre} · **Tone:** ${settings.tone} · **Language:** ${settings.language}\n\n## Cast\n${cast}\n\n## Scene\n\n${body}\n`;
}

function download(filename, content, type) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function loadSample() {
  characters = structuredClone(SAMPLE_CHARACTERS);
  $("premise").value =
    "A sky-pirate scout who is afraid of heights gets caught stealing a ship's ledger, but the smiling vice-captain reveals the ledger was bait and offers her a job instead.";
  $("genre").value = "Airship fantasy";
  $("language").value = "English";
  renderCharacters();
  script = sampleScript();
  renderScript("Sample scene loaded. Press Generate to make your own.");
  setStatus("");
}

$("addCharacter").addEventListener("click", () => {
  if (characters.length >= 5) {
    setStatus("Five characters is plenty for one scene.", true);
    return;
  }
  characters.push({
    name: `Character ${characters.length + 1}`,
    role: "Describe their personality",
    pitch: 1,
    rate: 1,
    lang: "en-US",
  });
  renderCharacters();
});
$("generate").addEventListener("click", generate);
$("play").addEventListener("click", playVoices);
$("stop").addEventListener("click", stopVoices);
$("loadSampleTop").addEventListener("click", loadSample);
$("copyMd").addEventListener("click", async () => {
  await navigator.clipboard.writeText(toMarkdown());
  setStatus("Markdown copied.");
});
$("downloadMd").addEventListener("click", () =>
  download("scenevoice-script.md", toMarkdown(), "text/markdown")
);
$("downloadJson").addEventListener("click", () =>
  download(
    "scenevoice-script.json",
    JSON.stringify({ settings: currentSettings(), characters, lines: script }, null, 2),
    "application/json"
  )
);

loadSample();
