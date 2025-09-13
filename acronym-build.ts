// 8 SEPTEMBER 2025

const skipWords = ['A', 'FOR', 'AN', 'AND', 'BY', 'OF'];

export default function buildAcronym(str: string): string {

  const stringArray = str.replace(/\s+/g, ' ').toUpperCase().trim().split(' ');
  const acronym: string[] = [stringArray[0][0]];

  if (stringArray.length === 1)
    return acronym.join('');

  stringArray.splice(1).forEach((word) => {
    if (!skipWords.includes(word)) {
      acronym.push(word.charAt(0));
    }
  });

  return acronym.join('');
}
