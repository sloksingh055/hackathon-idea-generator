// Hackathon Idea Generator — Team Gladiatior
const IDEAS = {
  voice: [
    { title: "Voice Study Buddy", desc: "A voice assistant that quizzes students aloud and explains answers." },
    { title: "Elderly Voice Companion", desc: "Voice reminders and friendly chat for elderly users in their own language." },
    { title: "Voice-First Todo", desc: "Add, complete and hear your tasks completely hands-free." },
    { title: "Pronunciation Coach", desc: "Practise speaking English and get instant pronunciation feedback." }
  ],
  image: [
    { title: "Plant Doctor", desc: "Snap a leaf photo and detect plant diseases with care tips." },
    { title: "Food Calorie Scanner", desc: "Photograph your meal to estimate calories and nutrition." },
    { title: "Handwritten Notes Digitiser", desc: "Turn notebook photos into searchable, shareable text." },
    { title: "Waste Sorter", desc: "Classify waste from a photo into recyclable, compost or landfill." }
  ],
  video: [
    { title: "Sign Language Translator", desc: "Translate sign language gestures from webcam video into text." },
    { title: "Smart Lecture Summariser", desc: "Record a lecture and auto-generate chapters, notes and quizzes." },
    { title: "Posture Coach", desc: "Webcam AI that warns you when your sitting posture slips." },
    { title: "Sports Highlight Maker", desc: "Detect exciting moments in a match video and clip them automatically." }
  ]
};
const TWISTS = [
  "Twist: make it work offline.",
  "Twist: add a gamified streak system.",
  "Twist: support Hindi + English.",
  "Twist: design it for first-time smartphone users.",
  "Twist: add a leaderboard for teams.",
  "Twist: make the demo work in under 60 seconds."
];
const LABELS = { voice: "🎙️ Voice AI", image: "🖼️ Image AI", video: "🎬 Video AI" };
let currentTrack = "all";
let currentIdea = null;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
document.querySelectorAll(".track").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".track").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentTrack = btn.dataset.track;
  });
});
function generate() {
  const track = currentTrack === "all" ? pick(Object.keys(IDEAS)) : currentTrack;
  const idea = pick(IDEAS[track]);
  currentIdea = { track, ...idea, twist: pick(TWISTS) };
  document.getElementById("track-label").textContent = LABELS[track];
  document.getElementById("idea-title").textContent = idea.title;
  document.getElementById("idea-desc").textContent = idea.desc;
  document.getElementById("idea-twist").textContent = currentIdea.twist;
  const card = document.getElementById("card");
  card.classList.remove("pop");
  void card.offsetWidth;
  card.classList.add("pop");
}
function renderSaved() {
  const saved = JSON.parse(localStorage.getItem("savedIdeas") || "[]");
  document.getElementById("saved-list").innerHTML = saved.length ? saved.map((s) => `<li>${s}</li>`).join("") : "<li>No saved ideas yet.</li>";
}
document.getElementById("generate").addEventListener("click", generate);
document.getElementById("copy").addEventListener("click", async () => {
  if (!currentIdea) return alert("Generate an idea first!");
  await navigator.clipboard.writeText(`${currentIdea.title} (${LABELS[currentIdea.track]}): ${currentIdea.desc} ${currentIdea.twist}`);
  alert("Copied! 📋");
});
document.getElementById("save").addEventListener("click", () => {
  if (!currentIdea) return alert("Generate an idea first!");
  const saved = JSON.parse(localStorage.getItem("savedIdeas") || "[]");
  saved.push(`${LABELS[currentIdea.track]} — ${currentIdea.title}`);
  localStorage.setItem("savedIdeas", JSON.stringify(saved));
  renderSaved();
});
renderSaved();
