const excuses = [
  "It works on my machine.",
  "The API changed without telling me.",
  "It's a caching issue.",
  "Node modules are corrupted.",
  "The internet is slow today.",
  "The backend is returning strange data.",
  "Let's clear the cache and try again.",
  "It was working yesterday.",
];

function getDevExcuse() {
  const random = Math.floor(Math.random() * excuses.length);
  return excuses[random];
}

module.exports = getDevExcuse;
