// credit: veyzzdev
const config = require("./config.js");
const scores = require("./store.js")("devcore_trivia");

const text = {
  ask: (q) => `${q} Answer with /a <answer>`,
  win: (name, answer, points) => `${name} got it: ${answer}. Total points: ${points}`,
  timeout: (answer) => `Time is up! The answer was: ${answer}`,
  wrong: "That is not it, try again.",
  none: "There is no question right now.",
  empty: "Nobody has scored yet.",
};
const style = { author: "Quiz", color: config.color };

let current = null;
let deck = [];

function normalize(value) {
  return value
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

function shuffled(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function scheduleNext() {
  setTimeout(ask, config.intervalMinutes * 60_000);
}

function ask() {
  if (PlayerManager.getAll().length < config.minPlayers) return scheduleNext();
  if (deck.length === 0) deck = shuffled(config.questions);
  const question = deck.pop();
  current = {
    question,
    timer: setTimeout(() => {
      current = null;
      Chat.sendToAll(text.timeout(question.a[0]), style);
      scheduleNext();
    }, config.answerSeconds * 1000),
  };
  Chat.sendToAll(text.ask(question.q), style);
}

function answer(player, guess) {
  if (!current) return Chat.sendToPlayer(player, text.none, style);
  const { question, timer } = current;
  if (!question.a.some((accepted) => normalize(accepted) === normalize(guess))) {
    return Chat.sendToPlayer(player, text.wrong, style);
  }
  clearTimeout(timer);
  current = null;
  scheduleNext();

  const points = (scores.rows.get(player.accountId)?.points ?? 0) + 1;
  if (player.accountId) {
    scores.rows.set(player.accountId, { name: player.nickname, points });
    scores.save();
  }
  Chat.sendToAll(text.win(player.nickname, question.a[0], points), style);
}

function top(player) {
  const best = [...scores.rows.values()].sort((a, b) => b.points - a.points).slice(0, 5);
  if (best.length === 0) return Chat.sendToPlayer(player, text.empty, style);
  best.forEach((row, i) => Chat.sendToPlayer(player, `${i + 1}. ${row.name}: ${row.points}`, style));
}

Events.on("chatCommand", (player, message, command, args) => {
  const name = command.toLowerCase();
  if (name === "a" || name === "answer") answer(player, args.join(" "));
  else if (name === "quiztop") top(player);
});

scheduleNext();
