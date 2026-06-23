export type QuizAnswer = {
  questionId: string;
  value: string;
};

export type ResultProfile = {
  id: string;
  title: string;
  summary: string;
  tips: { icon: string; heading: string; body: string }[];
};

export const questions = [
  {
    id: "q1",
    text: "Which of these feels most true about your business right now?",
    options: [
      { value: "dependency", label: "I can't step away — things fall apart without me" },
      { value: "team", label: "My team doesn't know what to do without being told" },
      { value: "growth", label: "We're growing but things are getting messier, not cleaner" },
      { value: "recurring", label: "We keep repeating the same mistakes" },
    ],
  },
  {
    id: "q2",
    text: "When something goes wrong, what usually happens?",
    options: [
      { value: "dependency", label: "I handle it myself — it's faster that way" },
      { value: "recurring", label: "Someone fixes it, but we don't know why it happened" },
      { value: "recurring", label: "It becomes a problem we never quite solve" },
      { value: "team", label: "It depends on who's working that day" },
    ],
  },
  {
    id: "q3",
    text: "How does your team learn what to do?",
    options: [
      { value: "dependency", label: "Mostly from watching me or a senior person" },
      { value: "team", label: "We have some written guides, but they're outdated" },
      { value: "team", label: "They figure it out as they go" },
      { value: "growth", label: "We have solid onboarding — this isn't our issue" },
    ],
  },
  {
    id: "q4",
    text: "What's your biggest frustration with how things run today?",
    options: [
      { value: "dependency", label: "Everything runs through me and I'm exhausted" },
      { value: "team", label: "My team is capable but inconsistent" },
      { value: "recurring", label: "We lose time to miscommunication and rework" },
      { value: "growth", label: "I can't see the big picture because I'm always in the weeds" },
    ],
  },
  {
    id: "q5",
    text: "What would 'fixed' look like to you?",
    options: [
      { value: "dependency", label: "Taking a real vacation without my phone blowing up" },
      { value: "team", label: "Hiring confidently, knowing new people will get up to speed" },
      { value: "growth", label: "Spending my time on work that actually moves the needle" },
      { value: "dependency", label: "Having a business that could run without me if it had to" },
    ],
  },
];

export const resultProfiles: Record<string, ResultProfile> = {
  dependency: {
    id: "dependency",
    title: "Your business is running on you — and that's costing you more than you think.",
    summary:
      "The biggest opportunity here is reducing your personal dependency in day-to-day operations. You've built something real; now it's time to build the systems that let it run without you at the center of everything.",
    tips: [
      {
        icon: "📋",
        heading: "Write down the top 5 things only you do",
        body: "List the tasks no one else can handle. Those are your first candidates for documentation or delegation.",
      },
      {
        icon: "⏱",
        heading: "Set a 'no-me' hour each day",
        body: "Pick one hour where your team handles questions without you. It builds their confidence and shows you what systems you're missing.",
      },
      {
        icon: "📄",
        heading: "Document one process this week",
        body: "Pick the thing you explain most often and write it down — who does what, in what order, and what done looks like.",
      },
      {
        icon: "✉️",
        heading: "Create a decision-making framework",
        body: "Write a simple one-pager: what decisions your team can make alone, what needs your input, and what escalates to you. This alone cuts constant interruptions.",
      },
    ],
  },
  team: {
    id: "team",
    title: "Your team has potential — but they're missing the structure to use it.",
    summary:
      "The biggest opportunity is building clear expectations and documented processes so your team can perform consistently without constant direction. Capable people do their best work when they know exactly what's expected.",
    tips: [
      {
        icon: "📝",
        heading: "Create one-page process summaries",
        body: "Start with your most repeated tasks. A single page per process — what triggers it, what the steps are, who owns what — is enough to get started.",
      },
      {
        icon: "🗓",
        heading: "Hold a 15-minute weekly standup",
        body: "What's done, what's next, what's blocked. A short weekly rhythm fixes more miscommunication than most owners expect.",
      },
      {
        icon: "🎯",
        heading: "Define what 'good' looks like",
        body: "For your top 3 roles, write down what a great week looks like in concrete terms. People can't hit a target they can't see.",
      },
      {
        icon: "🔄",
        heading: "Build a simple onboarding checklist",
        body: "Even a 10-item checklist for new hires cuts ramp-up time and reduces the 'how do we do this here?' questions in the first month.",
      },
    ],
  },
  growth: {
    id: "growth",
    title: "You're growing — now your systems need to grow with you.",
    summary:
      "Growth is exposing the gaps in your current setup. What worked when you had 3 people doesn't work at 10, and it won't work at 20. The opportunity is to build infrastructure that scales with you instead of holding you back.",
    tips: [
      {
        icon: "🗺",
        heading: "Map your most important workflows end-to-end",
        body: "Draw out how work actually moves through your business — from inquiry to delivery. You'll immediately spot where things get handed off poorly or dropped.",
      },
      {
        icon: "📊",
        heading: "Track your time for one week",
        body: "A simple time log shows you where your hours actually go — and which tasks you should be delegating as you grow.",
      },
      {
        icon: "🔧",
        heading: "Standardize before you scale",
        body: "Pick your top 3 core processes and write a standard version. Scaling inconsistency just creates bigger inconsistency.",
      },
      {
        icon: "📈",
        heading: "Identify your growth bottleneck",
        body: "Ask: what is the single constraint that, if removed, would let us handle 2x the volume? Start there.",
      },
    ],
  },
  recurring: {
    id: "recurring",
    title: "The same problems keep coming back because the root cause hasn't been fixed.",
    summary:
      "Your business might be in firefighting mode — solving the same problems repeatedly instead of building systems that prevent them. The opportunity is to shift from reactive to proactive by finding and fixing the root cause once.",
    tips: [
      {
        icon: "🔍",
        heading: "Do a 5-whys on your most recurring problem",
        body: "Pick the issue that comes up most. Ask 'why did this happen?' five times in a row. The fifth answer is usually the real cause — and where to focus.",
      },
      {
        icon: "📋",
        heading: "Create a simple incident log",
        body: "When something goes wrong, write down what happened and why. Patterns in that log will tell you exactly where your systems are breaking.",
      },
      {
        icon: "✅",
        heading: "Build checklists for your highest-risk processes",
        body: "The processes where mistakes are most costly — billing, customer delivery, safety — are the best candidates for a simple checklist to prevent errors.",
      },
      {
        icon: "🗣",
        heading: "Create a channel for team feedback",
        body: "Your frontline employees often know what's breaking before you do. A simple weekly form or Slack channel asking 'what got in your way this week?' surfaces problems before they repeat.",
      },
    ],
  },
};

export function scoreQuiz(answers: QuizAnswer[]): string {
  const tally: Record<string, number> = {
    dependency: 0,
    team: 0,
    growth: 0,
    recurring: 0,
  };

  answers.forEach((answer) => {
    const question = questions.find((q) => q.id === answer.questionId);
    if (!question) return;
    const option = question.options.find((o) => o.label === answer.value);
    if (option) tally[option.value] = (tally[option.value] || 0) + 1;
  });

  return Object.entries(tally).sort((a, b) => b[1] - a[1])[0][0];
}
