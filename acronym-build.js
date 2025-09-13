const skipWords = [
  "A",
  "FOR",
  "AN",
  "AND",
  "BY",
  "OF"
];

// deno-lint-ignore no-unused-vars
function buildAcronym(str) {

  const stringArray = str.replace(/\s+/g, " ").toUpperCase().trim().split(" ");
  const acronym = [
    stringArray[0][0]
  ];

  if (stringArray.length === 1) return acronym.join("");

  stringArray.splice(1).forEach((word) => {
    if (!skipWords.includes(word)) {
      acronym.push(word.charAt(0));
    }
  });

  return acronym.join("");
}
