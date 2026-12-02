import fs from 'fs';
import path from 'path';

const CONTENT_DIR = path.join(process.cwd(), 'content', 'prompts');

function readMd(file) {
  return fs.readFileSync(path.join(CONTENT_DIR, file), 'utf8');
}

function motionMarkdown() {
  const raw = readMd('motion.md');
  return raw.replace(
    'Viral%20Motion%20Explanation%20Video%20Prompts/Gemini_Generated_Image_37881d37881d3788_(1).png',
    '/images/motion-example.png'
  );
}

function mythologyMarkdown() {
  const story = readMd('mythology-story-generator.md');
  const generator = readMd('mythology-2d-animation-generator.md');
  return [
    '# 2D Animation — Mythological Video — Full Prompts',
    '',
    "> This page collects the complete prompts for the upcoming mythological 2D animation video, exactly as shared in the Suman's Academy prompt library. The video is in production — both master prompts are already here in full below.",
    '',
    story.trim(),
    '',
    '---',
    '',
    generator.trim(),
    '',
  ].join('\n');
}

export const PROMPTS = [
  {
    slug: 'stickman',
    id: 'stickman',
    cat: 'Stickman & Shorts',
    status: 'live',
    title: '86K Subs in 12 Videos! Create Viral Stickman Shorts Using Just 1 Free Prompt with Google Gemini',
    shortTitle: 'Viral Stickman Shorts — 1 Free Prompt',
    desc: "The one-prompt system behind the channel's stickman Shorts growth — cinematic VS comparison animations, made with Google Gemini.",
    promptName: 'Cinematic Stickman VS Comparison Animation System',
    tools: 'Google Gemini',
    yt: 'https://youtu.be/SIsJE0KXxUY',
    img: '/images/thumb-stickman.jpeg',
    imgAlt: 'Video thumbnail — stickman character bursting through a phone screen, text: 1 Prompt, 26M+ views, Master Prompt, 100% Free',
    markdownFile: 'stickman.md',
    overview:
      'This is the exact one-prompt system from the Stickman Shorts tutorial. Instead of writing a new prompt for every scene, you use one master system prompt in Google Gemini and it generates cinematic VS comparison stickman animations for you — the same format behind the channel reaching 86K subscribers in just 12 videos.',
    includes: [
      'The complete Cinematic Stickman VS Comparison Animation System prompt',
      'How the VS comparison format is structured, scene by scene',
      'The cinematic style, camera and pacing built into the system',
      'How to swap in your own two characters, topics or match-ups',
    ],
    steps: [
      ['Watch the tutorial first', 'Play the video on this page once, end to end, so you can see the final result and how each scene is built.'],
      ['Open Google Gemini', 'Go to Google Gemini (free) and start a fresh chat — this system is designed to run there.'],
      ['Paste the master prompt', 'Copy the full system prompt from the prompt box on this page and paste it as your first message in Gemini.'],
      ['Give it your VS idea', 'Tell Gemini your comparison — for example two characters, two eras, or two lifestyles — and let the system build the scenes.'],
      ['Generate, pick and post', 'Generate your scenes, pick the strongest takes, join them in your editor and post as a Short, just like the video shows.'],
    ],
    tips: [
      'Keep your VS idea simple — one clear contrast works best.',
      'Regenerate a weak scene instead of accepting it; the system is built for quick retries.',
      'Stay consistent: use the same characters and style across the whole Short.',
    ],
  },
  {
    slug: 'toon',
    id: 'toon',
    cat: '3D Animation',
    status: 'live',
    title: 'Create viral 3D toon animations like a pro for FREE? In this step-by-step tutorial (Google Flow AI)',
    shortTitle: 'Viral 3D Toon Animations — Google Flow AI',
    desc: 'A complete step-by-step walkthrough for making pro-looking 3D toon animations for free with Google Flow AI.',
    promptName: 'Cinematic Stickman VS Comparison Animation System',
    tools: 'Google Flow AI',
    yt: 'https://youtu.be/6aRdUltayaM',
    img: '/images/thumb-toon.jpeg',
    imgAlt: 'Video thumbnail — three polaroid-style frames of 3D toon characters in a classroom, text: Create 3D Animation, 100% Free',
    markdownFile: 'stickman.md',
    overview:
      'This page collects everything from the 3D Toon Animations tutorial — a complete, free workflow in Google Flow AI for creating pro-looking 3D toon animations, step by step. It uses the same Cinematic Stickman VS Comparison Animation System page shared with the Stickman tutorial, applied here inside the Flow workflow — and that complete system prompt is reproduced word for word in the article below.',
    includes: [
      'The shared Cinematic Stickman VS Comparison Animation System prompt — complete and word for word below',
      'The Google Flow AI workflow used in the tutorial, step by step',
      'How scenes are set up, generated and refined in Flow',
      'How to keep the 3D toon look consistent from scene to scene',
    ],
    steps: [
      ['Watch the tutorial first', 'Play the video on this page and note the order in which Flow is used — setup first, generation second.'],
      ['Open Google Flow AI', 'Open Google Flow (free) and create a new project for your animation.'],
      ['Use the prompt system', 'Work through the prompt content on this page and adapt it to your characters and scenes in Flow.'],
      ['Generate scene by scene', 'Create one scene at a time, review each result, and regenerate anything that breaks the style.'],
      ['Assemble your video', 'Put the approved scenes together in order, add sound, and export your finished 3D toon video.'],
    ],
    tips: [
      'Generate scene by scene — never try to build the whole video in one go.',
      'Keep character descriptions identical in every scene for a consistent look.',
      "Save your best generations immediately so you don't lose a good take.",
    ],
  },
  {
    slug: 'motion',
    id: 'motion',
    cat: 'Motion Graphics',
    status: 'live',
    title: 'One Master Prompt = UNLIMITED 3D Motion Graphics (100% Free) with ChatGPT, Claude & Google Flow',
    shortTitle: 'One Master Prompt — Unlimited 3D Motion Graphics',
    desc: 'One master prompt that generates endless 3D motion-graphics explanation videos — using ChatGPT, Claude and Google Flow, all free.',
    promptName: 'Viral Motion Explanation Video Prompts',
    tools: 'ChatGPT • Claude • Google Flow',
    yt: 'https://youtu.be/jlcKll_vODg',
    img: '/images/thumb-motion.jpeg',
    imgAlt: 'Video thumbnail — four vertical motion-graphics frames with view counts, text: One Prompt, Motion Graphics, 100% Free',
    markdownFile: 'motion.md',
    overview:
      'One master prompt, unlimited videos. This page holds the Viral Motion Explanation Video Prompts from the tutorial — a reusable master prompt that turns any topic into a polished 3D motion-graphics explanation video, using ChatGPT, Claude and Google Flow together, all free.',
    includes: [
      'The Viral Motion Explanation Video Prompts — the master prompt set',
      'How one prompt is reused for unlimited topics and videos',
      'How ChatGPT / Claude and Google Flow are combined in the workflow',
      'The motion-graphics style and structure the prompts produce',
    ],
    steps: [
      ['Watch the tutorial first', 'Play the video on this page to see how a single master prompt becomes a full motion-graphics video.'],
      ['Pick your topic', 'Choose the one idea you want to explain — the clearer the topic, the better the video.'],
      ['Run the master prompt', 'Paste the master prompt from this page into ChatGPT or Claude and give it your topic.'],
      ['Build the visuals in Google Flow', 'Take the output into Google Flow and generate the 3D motion-graphics scenes, as shown in the video.'],
      ['Reuse it for the next video', "Keep the same master prompt and only change the topic — that's how one prompt gives you unlimited videos."],
    ],
    tips: [
      "One topic per video — don't overload a single explanation.",
      'Keep the master prompt unchanged; only swap the topic each time.',
      'Preview the full sequence before exporting so the flow of scenes makes sense.',
    ],
  },
  {
    slug: 'mythology',
    id: 'mythology',
    cat: 'Coming Soon',
    status: 'soon',
    title: '2D Animation — Mythological Video',
    shortTitle: '2D Animation — Mythological Video',
    desc: 'A mythological story retold as a flat 2D animation. Video in production — its prompt page is already live right here for an early look.',
    promptName: '2D Animation — Mythological Video (prompt page)',
    tools: '2D Animation',
    yt: '',
    img: '/images/thumb-mythology.webp',
    imgAlt: 'Flat 2D animation illustration of a young warrior with a bow at the centre of a circular Chakravyuh formation at sunset',
    markdownFile: null,
    overview:
      'The upcoming tutorial retells a mythological story as a flat 2D animation. The video is still in production — and its complete prompts are already here in full: the Story Generator master prompt and the 2D Animation Generator master prompt, reproduced word for word below.',
    includes: [
      'Part 1 — the complete Story Generator master prompt, word for word',
      'Part 2 — the complete 2D Animation Generator master prompt, word for word',
      'The Hindu mythology research and storytelling workflow behind the series',
      'The locked cinematic 2D mythological style, timeline and audio rules',
    ],
    steps: [
      ['Preview this page', "Read through what's planned below — story, style and scene approach."],
      ['Check the checklist', "See what's already confirmed for this video in the Coming Soon section on the home page."],
      ['Come back on launch day', 'When the video publishes, this same page will gain the video — the complete prompts are already here, no new link to hunt for.'],
    ],
    tips: [
      'The full prompts are already on this page — bookmark it, and the video will join it here on launch day.',
      'Watch the other tutorials meanwhile; the same watch → prompt → create flow will apply here.',
    ],
  },
];

export const TOOLS = [
  'Google Gemini',
  'Google Flow AI',
  'ChatGPT',
  'Claude',
  'YouTube Shorts',
  'Free AI Tools',
];

export const FAQS = [
  {
    q: 'Are the prompts free?',
    a: 'Yes. Every prompt page here is free to open and use — the same pages shared with the videos. No sign-up is needed.',
  },
  {
    q: 'Where do I copy the actual prompt from?',
    a: "Tap “Get the prompt” on any card — it opens that prompt's own page right here on this website, with the complete original prompt text rendered as a formatted Markdown article. Use Copy prompt to copy it all, or Download .md to save it as a file. Nothing sends you to Notion anymore.",
  },
  {
    q: 'Which tools do I need?',
    a: 'Only free ones: Google Gemini for the stickman system, Google Flow AI for the 3D toon and motion-graphics videos, plus ChatGPT or Claude where the tutorial uses them. Each card names its tools.',
  },
  {
    q: 'When is the mythological 2D animation video coming?',
    a: 'It is in production now and marked “Upcoming” above. Its prompt page is already linked so you can preview it — the video will be added here the day it publishes.',
  },
  {
    q: 'Will more prompts be added?',
    a: "Yes — one by one, with every new tutorial. This page now holds exactly what's published: 3 tutorials with prompts, and 1 on the way.",
  },
];

export function ytId(url) {
  const m =
    /youtu\.be\/([A-Za-z0-9_-]+)/.exec(url || '') ||
    /youtube\.com\/(?:watch\?v=|embed\/)([A-Za-z0-9_-]+)/.exec(url || '');
  return m ? m[1] : '';
}

export function getPromptMarkdown(prompt) {
  if (prompt.slug === 'mythology') return mythologyMarkdown();
  if (prompt.slug === 'motion') return motionMarkdown();
  return readMd(prompt.markdownFile);
}

export function getPrompt(slug) {
  const prompt = PROMPTS.find((p) => p.slug === slug);
  if (!prompt) return null;
  return { ...prompt, markdown: getPromptMarkdown(prompt) };
}

export function getAllPrompts() {
  return PROMPTS.map((p) => ({ ...p, markdown: getPromptMarkdown(p) }));
}

export function getPromptSummaries() {
  return PROMPTS.map((p) => ({ ...p }));
}
