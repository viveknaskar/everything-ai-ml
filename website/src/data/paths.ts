import { sections, type Resource } from "@/data/resources";

// Guided learning paths built on top of the resource catalogue.
// Steps point at catalogue entries by URL, so titles and descriptions
// stay defined in one place (resources.ts). tests/paths.test.ts fails
// if a step's URL is missing from the catalogue.

export type PathLevel = "Beginner" | "Intermediate" | "Advanced";

export interface PathStep {
  url: string;
  /** What to pay attention to, or what to do, with this resource. */
  focus: string;
}

export interface LearningPath {
  id: string;
  title: string;
  icon: string;
  /**
   * The path's route-line colour, used for its line, stops and markers.
   * Must stay at 3:1 or more against both themes' backgrounds
   * (tests/paths.test.ts checks this).
   */
  color: string;
  /** The question the path answers, in the learner's words. */
  question: string;
  summary: string;
  level: PathLevel;
  /** Rough total effort, [min, max] hours. */
  hours: [number, number];
  /** Ids of paths worth doing first. */
  prerequisites: string[];
  steps: PathStep[];
  project: {
    brief: string;
    checks: string[];
  };
  /** A prompt to paste into any AI assistant to get tutored through the path. */
  tutorPrompt: string;
}

export const paths: LearningPath[] = [
  {
    id: "how-llms-work",
    title: "Understand how LLMs work",
    icon: "🧠",
    color: "#3b72e8",
    question: "What is actually happening when a chatbot answers me?",
    summary:
      "Build a working mental model of large language models: next-word prediction, training, transformers and attention, without needing the maths up front.",
    level: "Beginner",
    hours: [3, 5],
    prerequisites: [],
    steps: [
      {
        url: "https://www.youtube.com/watch?v=LPZh9BOjkQs",
        focus:
          "Start here for the big picture. Afterwards, explain in two sentences what a model predicts and where its knowledge comes from.",
      },
      {
        url: "https://www.youtube.com/watch?v=zjkBMFhNj_g",
        focus:
          "Watch the first half closely: pretraining versus fine-tuning, and why a model can sound confident while being wrong.",
      },
      {
        url: "https://poloclub.github.io/transformer-explainer/",
        focus:
          "Type your own sentence and watch the next-token probabilities change. Try changing the temperature.",
      },
      {
        url: "http://jalammar.github.io/illustrated-transformer/",
        focus:
          "Read the self-attention section slowly. You don't need every detail; aim to describe what attention lets a word 'look at'.",
      },
      {
        url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi",
        focus:
          "Optional depth: chapters 5–7 cover transformers, attention and how facts get stored. Come back to chapters 1–4 if neural networks are new to you.",
      },
    ],
    project: {
      brief:
        "Write a one-page explainer, for a friend who has never used AI, on how a chatbot produces an answer and why it sometimes makes things up.",
      checks: [
        "It explains next-token prediction without jargon.",
        "It separates what the model learned in training from what you typed in the chat.",
        "It gives one concrete reason a model can state something false with confidence.",
        "A non-technical reader can follow it without asking you questions.",
      ],
    },
    tutorPrompt:
      "You are my tutor for understanding how large language models work. I am a beginner. Teach me one idea at a time: tokens, next-token prediction, pretraining, fine-tuning, attention, and why models hallucinate. After each idea, ask me one question to check I understood before moving on. If I get it wrong, explain it a different way. Don't use maths unless I ask for it.",
  },
  {
    id: "prompting",
    title: "Write prompts you can rely on",
    icon: "✍️",
    color: "#d9661a",
    question: "Why do I get great answers sometimes and useless ones other times?",
    summary:
      "Learn the habits behind consistently good results: clear instructions, context, examples, structure and iterating on a prompt like a draft.",
    level: "Beginner",
    hours: [3, 5],
    prerequisites: ["how-llms-work"],
    steps: [
      {
        url: "https://help.openai.com/en/articles/10032626-prompt-engineering-best-practices-for-chatgpt",
        focus: "A quick baseline: be specific, give context, iterate. Note which of these you skip today.",
      },
      {
        url: "https://support.google.com/a/users/answer/14200040?hl=en",
        focus:
          "Study the before-and-after examples. Rewrite one of your own recent prompts the same way.",
      },
      {
        url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview",
        focus:
          "Focus on giving the model a role, using examples, and structuring long prompts with clear sections.",
      },
      {
        url: "https://github.com/anthropics/prompt-eng-interactive-tutorial",
        focus:
          "Do at least the first four chapters hands-on. The exercises make the difference between knowing a tip and using it.",
      },
      {
        url: "https://www.promptingguide.ai/",
        focus:
          "Use as a reference, not a read-through: look up few-shot and chain-of-thought prompting when you need them.",
      },
    ],
    project: {
      brief:
        "Pick a task you do every week (a status update, an email reply, a summary). Write a reusable prompt for it, test it on three different real inputs, and keep a short log of what you changed and why.",
      checks: [
        "The prompt states the goal, the audience and the format of the output.",
        "It includes at least one example of a good output.",
        "You tested it on three different inputs, not just one.",
        "Your log shows at least two revisions and the problem each one fixed.",
      ],
    },
    tutorPrompt:
      "You are a prompt-writing coach. I'll paste prompts I've written. For each one, tell me what is ambiguous, what context is missing, and what output format I should ask for. Then show me an improved version and explain each change in one line. Finally, give me two test inputs that would expose weaknesses in my prompt.",
  },
  {
    id: "everyday-ai",
    title: "Use AI assistants for everyday work",
    icon: "💼",
    color: "#0d9488",
    question: "Which AI features are actually worth using in my day-to-day work?",
    summary:
      "Go beyond chatting: projects, file uploads, research, memory and connected tools, plus a framework for deciding what to hand to AI and what to keep.",
    level: "Beginner",
    hours: [2, 4],
    prerequisites: [],
    steps: [
      {
        url: "https://academy.claude.com/courses/ai-fluency-framework-foundations",
        focus:
          "Learn the 4D framework first. Delegation and Discernment are the two you'll use most when deciding what to trust.",
      },
      {
        url: "https://www.youtube.com/watch?v=EWvNQjAaOHw",
        focus:
          "Notice how Karpathy picks a tool or mode for each task. Write down two habits you want to copy.",
      },
      {
        url: "https://academy.claude.com/courses/claude-101",
        focus: "Focus on projects, artifacts and connected tools if you've only used plain chat so far.",
      },
      {
        url: "https://help.openai.com/en/articles/9260256-chatgpt-capabilities-overview",
        focus:
          "Compare with Claude 101: list the features both assistants share and the ones only one offers.",
      },
    ],
    project: {
      brief:
        "Take one recurring piece of work (a weekly report, meeting notes, research for a decision) and redo it with an AI assistant. Write a short before-and-after note covering time saved, quality, and what you had to check by hand.",
      checks: [
        "You chose the task deliberately, using the Delegation questions.",
        "You used at least one feature beyond plain chat (a project, file upload, research mode or connector).",
        "You fact-checked the output and noted anything you corrected.",
        "Your note says honestly whether you'll keep doing it this way.",
      ],
    },
    tutorPrompt:
      "Help me find where AI can save me time at work. Ask me about my role and my typical week, one question at a time. Then suggest three tasks I could hand to an AI assistant, ranked by value and risk. For each, tell me which assistant feature to use and what I must still check myself.",
  },
  {
    id: "research",
    title: "Research with AI and check the sources",
    icon: "🔎",
    color: "#ad7d00",
    question: "How do I use AI to research something without being fooled?",
    summary:
      "Use AI search and deep-research modes to gather information quickly, then verify what you find with a simple fact-checking routine before you rely on it.",
    level: "Beginner",
    hours: [2, 4],
    prerequisites: ["everyday-ai"],
    steps: [
      {
        url: "https://hapgood.us/2019/06/19/sift-the-four-moves/",
        focus:
          "Learn the four moves first. You'll use them on every AI answer in this path, not just on web pages.",
      },
      {
        url: "https://help.openai.com/en/articles/9260256-chatgpt-capabilities-overview",
        focus:
          "Read the search and deep research sections. Note when each one is worth the extra time, and what it cites.",
      },
      {
        url: "https://support.google.com/gemininotebook/answer/16179559?hl=en",
        focus:
          "Optional: when you already have the documents, ask questions of them in a notebook instead of the open web. Click a few citations to check each quote says what the answer claims.",
      },
      {
        url: "https://www.youtube.com/watch?v=EWvNQjAaOHw",
        focus:
          "Watch how Karpathy uses search and deep research, and how he double-checks what comes back.",
      },
      {
        url: "https://academy.claude.com/courses/ai-fluency-framework-foundations",
        focus:
          "Revisit the Discernment lessons: judging an AI's output, its process and its behaviour, not just whether it sounds right.",
      },
      {
        url: "https://asta.allen.ai",
        focus:
          "If your question is academic, try a research assistant built on scientific papers and compare it with a general chatbot.",
      },
    ],
    project: {
      brief:
        "Pick a real question you care about (a purchase, a health claim, a decision at work). Research it with an AI assistant, then write a one-page brief that you'd be comfortable sharing.",
      checks: [
        "Every key claim links to a source you opened yourself.",
        "You traced at least one claim back to its original source, not a summary of it.",
        "You noted at least one thing the AI got wrong or overstated.",
        "The brief separates what's well supported from what's uncertain.",
      ],
    },
    tutorPrompt:
      "Coach me through researching a question with AI. Ask me for my question first. Then help me break it into sub-questions, suggest search queries, and, as I bring back answers and sources, quiz me using the SIFT moves: Stop, Investigate the source, Find better coverage, Trace claims to the original. Point out when I'm trusting a source too quickly.",
  },
  {
    id: "data-analysis",
    title: "Analyze data with Python and AI",
    icon: "📊",
    color: "#2f9e44",
    question: "Can I trust the numbers when AI analyzes my spreadsheet?",
    summary:
      "Learn enough pandas to load, clean, summarize and chart a dataset yourself, then use AI as a fast assistant whose work you can verify.",
    level: "Beginner",
    hours: [4, 6],
    prerequisites: ["prompting"],
    steps: [
      {
        url: "https://pandas.pydata.org/docs/getting_started/intro_tutorials/index.html",
        focus:
          "Work through reading data, selecting subsets, summary statistics and combining tables. Type the code; don't just read it.",
      },
      {
        url: "https://numpy.org/devdocs/user/quickstart.html",
        focus: "Skim arrays and basic operations. That's enough to understand what pandas does underneath.",
      },
      {
        url: "https://matplotlib.org/stable/tutorials/index.html",
        focus: "Make one bar chart and one line chart from your own data, with labelled axes.",
      },
      {
        url: "https://help.openai.com/en/articles/8437071-data-analysis-with-chatgpt",
        focus:
          "Pay attention to reviewing the generated Python code. That's how you check an AI analysis instead of trusting it.",
      },
    ],
    project: {
      brief:
        "Find a small public dataset (or export one of your own, such as a budget). Analyze it in pandas yourself, then ask an AI assistant the same questions and compare the answers.",
      checks: [
        "You documented how you handled missing values and duplicates.",
        "Your totals reconcile with the raw data.",
        "You read the AI's code and found at least one assumption it made.",
        "Where your answer and the AI's differ, you explain why.",
      ],
    },
    tutorPrompt:
      "Be my data-analysis tutor. Generate a small CSV (about 15 rows) with a realistic mess in it: a duplicate row, a missing value, and one inconsistent category name. Ask me to clean it and compute a few totals in pandas, one step at a time. Check my code and answers, and don't reveal the solution until I've tried.",
  },
  {
    id: "n8n-automation",
    title: "Automate your work with n8n",
    icon: "⚙️",
    color: "#e5484d",
    question: "Can I automate the repetitive parts of my job without writing much code?",
    summary:
      "Build workflows in n8n that move data between your apps, call APIs and keep running when things go wrong, then add an AI step with a human check before it acts.",
    level: "Beginner",
    hours: [5, 8],
    prerequisites: [],
    steps: [
      {
        url: "https://docs.n8n.io/build-your-first-workflow",
        focus: "Build the tutorial workflow end to end. Run it, then change one node and run it again.",
      },
      {
        url: "https://docs.n8n.io/build/work-with-data/understand-n8ns-data-structure",
        focus:
          "Understand items: most confusing n8n behaviour comes from a node running once per item. Inspect the input and output of each node.",
      },
      {
        url: "https://docs.n8n.io/build/work-with-data/expressions-versus-data-nodes",
        focus: "Try the same transformation with an expression and with a data node, and note which is easier to read later.",
      },
      {
        url: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest",
        focus: "Call one public API that has no built-in n8n node. This is how you connect to almost anything.",
      },
      {
        url: "https://docs.n8n.io/build/flow-logic/handle-errors-gracefully",
        focus: "Set up an error workflow that notifies you, then break a node on purpose to check it fires.",
      },
      {
        url: "https://blog.n8n.io/throttling-vs-rate-limiting/",
        focus: "Add retries with backoff to your HTTP Request node so a temporary rate limit doesn't fail the run.",
      },
      {
        url: "https://blog.n8n.io/api-versioning-strategies/",
        focus: "Check which API version your workflow depends on and where the provider announces deprecations.",
      },
      {
        url: "https://docs.n8n.io/build/integrate-ai/ai-examples/human-in-the-loop-for-tools",
        focus:
          "If you add an AI step, require approval before it does anything you can't undo, like sending a message.",
      },
    ],
    project: {
      brief:
        "Automate one small, real chore: for example, collect new form responses into a spreadsheet and send yourself a daily summary. Run it for a few days before calling it done.",
      checks: [
        "It runs on a trigger or schedule, without you starting it.",
        "It calls at least one API or app and transforms the data in between.",
        "A failure notifies you instead of failing silently.",
        "Anything irreversible needs your approval first.",
        "It ran correctly on several days of real data.",
      ],
    },
    tutorPrompt:
      "Help me design my first n8n automation. Ask me what repetitive task I want to automate and which apps it involves, one question at a time. Then sketch the workflow as a list of nodes with what each one does, point out where it could fail, and tell me what to check in each node's output while I build it.",
  },
  {
    id: "local-models",
    title: "Run AI models on your own computer",
    icon: "💻",
    color: "#a5704a",
    question: "Can I use AI without sending my data to the cloud?",
    summary:
      "Check what your hardware can handle, run an open model locally with Ollama, and call it from code, including tool calling.",
    level: "Intermediate",
    hours: [2, 4],
    prerequisites: ["how-llms-work"],
    steps: [
      {
        url: "https://www.canirun.ai/",
        focus: "Check which model sizes your machine can run before downloading anything large.",
      },
      {
        url: "https://docs.ollama.com/quickstart",
        focus:
          "Install Ollama, run a small model in the terminal, then send it one request through the local API.",
      },
      {
        url: "https://docs.ollama.com/capabilities/tool-calling",
        focus:
          "Run the single-tool example, then the multi-turn agent loop. Notice the model only asks for a tool; your code runs it.",
      },
      {
        url: "https://github.com/openai/whisper",
        focus: "Optional: transcribe a short audio clip locally to see a non-chat model in action.",
      },
    ],
    project: {
      brief:
        "Build a small local script that answers questions about a folder of your own text notes using a local model, with no data leaving your machine.",
      checks: [
        "It runs with your network disconnected.",
        "You can explain why you picked that model size for your hardware.",
        "It handles a question the notes can't answer without inventing one.",
        "You measured roughly how long a typical answer takes.",
      ],
    },
    tutorPrompt:
      "Help me run AI models locally. Ask me for my operating system, RAM and GPU first. Then recommend two model sizes I can realistically run, walk me through installing Ollama and running one, and help me write a short Python script that calls it. Explain any errors I paste in.",
  },
  {
    id: "first-agent",
    title: "Build your first AI agent",
    icon: "🤖",
    color: "#6e56cf",
    question: "How do I build an agent that does a real task without going off the rails?",
    summary:
      "Learn what makes something an agent (a model, tools and a loop), build one, then make it reliable with debugging, evaluation, retries and basic security.",
    level: "Intermediate",
    hours: [8, 12],
    prerequisites: ["prompting", "how-llms-work"],
    steps: [
      {
        url: "https://huggingface.co/learn/agents-course/en/unit0/introduction",
        focus:
          "Do Unit 1 for the fundamentals: the thought, action and observation loop, and how tools are described to a model.",
      },
      {
        url: "https://github.com/microsoft/ai-agents-for-beginners",
        focus:
          "Read the lessons on tool use, planning and trustworthy agents. Skim the rest and come back when you need it.",
      },
      {
        url: "https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent",
        focus: "If you'd rather not write code, build your agent here: one chat model and one or two tools.",
      },
      {
        url: "https://blog.n8n.io/how-to-debug-failures-or-missteps-in-ai-agent-behavior/",
        focus: "When your agent misbehaves, work through the three levels in order before changing models.",
      },
      {
        url: "https://docs.n8n.io/build/integrate-ai/test-and-improve-ai-workflows/understand-why-to-test",
        focus: "Write five test inputs for your agent now, including two awkward edge cases.",
      },
      {
        url: "https://blog.n8n.io/throttling-vs-rate-limiting/",
        focus: "Add retries with backoff so a 429 error from the model API doesn't break a run.",
      },
      {
        url: "https://owasp.org/www-project-top-10-for-large-language-model-applications/",
        focus:
          "Read prompt injection and excessive agency. Ask what your agent could do if a tool returned malicious text.",
      },
    ],
    project: {
      brief:
        "Build a narrowly scoped agent with at most three tools (for example, one that triages incoming support emails into categories and drafts replies). Run it against your test set and write down how often it gets things right.",
      checks: [
        "The agent's job and limits fit in two sentences.",
        "Every tool has a clear description and does one thing.",
        "You ran at least five test cases and recorded the results.",
        "A failed API call is retried instead of crashing the run.",
        "Risky actions, like sending email, need human approval.",
      ],
    },
    tutorPrompt:
      "You are reviewing the design of my first AI agent. Ask me what task it does, which tools it has and what it is allowed to do on its own, one question at a time. Then point out the three most likely ways it will fail or be misused, and suggest a test case for each. Push back if the scope is too broad for a first agent.",
  },
  {
    id: "web-dev",
    title: "Build and publish your first website",
    icon: "🌐",
    color: "#0891b2",
    question: "How do I get my own page on the internet, and understand how it works?",
    summary:
      "Learn the basics of HTML, CSS and JavaScript by building a real page and publishing it, so you can read and fix web code, including code an AI writes for you.",
    level: "Beginner",
    hours: [10, 20],
    prerequisites: [],
    steps: [
      {
        url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website",
        focus: "Work through the whole module and publish your page by the end. A live link is the goal.",
      },
      {
        url: "https://github.com/microsoft/Web-Dev-For-Beginners",
        focus:
          "Do the getting-started and JavaScript basics lessons, then one project, such as the typing game. Skip the rest for now.",
      },
      {
        url: "https://www.theodinproject.com/paths/foundations/courses/foundations",
        focus:
          "Use it for more depth and practice when a topic doesn't stick. Foundations is long, so don't try to finish it within this path.",
      },
      {
        url: "https://code.claude.com/docs/en/best-practices",
        focus:
          "Once you can read your own code, try having a coding agent add a feature. Review every change before keeping it.",
      },
    ],
    project: {
      brief:
        "Build and publish a small personal site, such as a one-page portfolio or a page about a hobby, with at least one interactive element written in JavaScript.",
      checks: [
        "It's live at a public URL you can share.",
        "It works and stays readable on a phone.",
        "It has at least one interactive element you wrote or can fully explain.",
        "You can explain what every file in the project does.",
      ],
    },
    tutorPrompt:
      "Be my web development tutor. I'm a beginner building my first website. Teach me HTML, CSS and JavaScript one small step at a time, with an exercise after each step. When I paste my code, point out mistakes and explain why, but let me fix them myself. Don't write the whole site for me.",
  },
  {
    id: "code-with-agents",
    title: "Code with AI coding agents",
    icon: "🛠️",
    color: "#d6409f",
    question: "How do I get a coding agent to do real work in my codebase?",
    summary:
      "Set up and steer an AI coding agent: project instructions, plan mode, skills, MCP and reviewing what it changes.",
    level: "Intermediate",
    hours: [3, 5],
    prerequisites: ["prompting"],
    steps: [
      {
        url: "https://www.youtube.com/watch?v=3TwbE7gv6qo",
        focus:
          "Follow along in a real project. Set up a CLAUDE.md and try plan mode before letting the agent edit code.",
      },
      {
        url: "https://code.claude.com/docs/en/prompt-library",
        focus: "Pick three prompts that match work you do and try them on your own codebase.",
      },
      {
        url: "https://agentskills.io/home",
        focus: "Learn how skills package instructions and scripts so an agent can reuse them across projects.",
      },
      {
        url: "https://github.com/CloudAI-X/threejs-skills",
        focus:
          "A worked example of a skill that fixes outdated knowledge. Read one SKILL.md to see how it's structured.",
      },
    ],
    project: {
      brief:
        "Use a coding agent to make one real, reviewable change in a project you know: a bug fix, a small feature or a test suite. Commit it only after you have read and understood every line.",
      checks: [
        "The project has an instructions file (such as CLAUDE.md) describing how to build and test it.",
        "You reviewed a plan before the agent started editing.",
        "Tests or a manual check confirm the change works.",
        "You can explain every line of the diff without the agent's help.",
      ],
    },
    tutorPrompt:
      "Coach me on working with an AI coding agent. Ask me about my project and what I want to change. Help me write a short project instructions file, then a clear task prompt with acceptance criteria. After I share the agent's plan or diff, tell me what to check before I accept it.",
  },
];

const catalogue = new Map<string, Resource>();
for (const s of sections) {
  for (const r of [...(s.resources ?? []), ...(s.subsections ?? []).flatMap((sub) => sub.resources)]) {
    if (!catalogue.has(r.url)) catalogue.set(r.url, r);
  }
}

/** Looks up a catalogue resource by URL. */
export function findResource(url: string): Resource | undefined {
  return catalogue.get(url);
}

export function getPath(id: string): LearningPath | undefined {
  return paths.find((p) => p.id === id);
}

export function formatHours([min, max]: [number, number]): string {
  return min === max ? `${min} h` : `${min}–${max} h`;
}
