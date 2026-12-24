// What is inside the gifts.
export const WISHES: { en: string; de: string }[] = [
  {
    en: 'May your days be calm and your coffee stay warm.',
    de: 'Ruhige Tage und Kaffee, der warm bleibt.',
  },
  {
    en: 'I wish you good health and people who make you laugh.',
    de: 'Ich wünsche Ihnen Gesundheit und Menschen, die Sie zum Lachen bringen.',
  },
  {
    en: 'May someone you miss call you tonight.',
    de: 'Möge heute Abend jemand anrufen, den Sie vermissen.',
  },
  {
    en: 'A home that smells of oranges, cinnamon, and something in the oven.',
    de: 'Ein Zuhause, das nach Orangen, Zimt und frischem Gebäck duftet.',
  },
  {
    en: 'Time for the book that has been waiting for you all year.',
    de: 'Zeit für das Buch, das schon das ganze Jahr auf Sie wartet.',
  },
  {
    en: 'May every train you take this winter be on time.',
    de: 'Möge in diesem Winter jeder Ihrer Züge pünktlich sein.',
  },
  {
    en: 'May your code run on the first try, at least once.',
    de: 'Möge Ihr Code beim ersten Versuch laufen, wenigstens einmal.',
  },
  {
    en: 'May your loss go down and your spirits go up.',
    de: 'Möge der Loss sinken und die Laune steigen.',
  },
  {
    en: 'Kind reviewers, and a long holiday for Reviewer 2.',
    de: 'Freundliche Gutachten und einen langen Urlaub für Reviewer 2.',
  },
  {
    en: 'Sleep long, eat well, and leave the emails for January.',
    de: 'Schlafen Sie lange, essen Sie gut und lassen Sie die E-Mails bis Januar liegen.',
  },
  {
    en: 'May the new year surprise you in the best way.',
    de: 'Möge das neue Jahr Sie aufs Schönste überraschen.',
  },
  {
    en: 'Keep a small piece of this quiet night for the busy days.',
    de: 'Heben Sie sich ein Stück dieser stillen Nacht für die vollen Tage auf.',
  },
  {
    en: 'May your courage always be a little bigger than your worries.',
    de: 'Möge Ihr Mut immer ein wenig größer sein als Ihre Sorgen.',
  },
  {
    en: 'Old friends who stay close, and new ones who find you.',
    de: 'Alte Freunde, die bleiben, und neue, die Sie finden.',
  },
  {
    en: 'May the work you love get the time it deserves.',
    de: 'Möge die Arbeit, die Sie lieben, die Zeit bekommen, die sie verdient.',
  },
  {
    en: 'May there always be one more cookie in the tin.',
    de: 'Möge immer noch ein Plätzchen in der Dose sein.',
  },
  {
    en: 'Snow when you want it, and dry roads when you need them.',
    de: 'Schnee, wenn Sie ihn mögen, und freie Straßen, wenn Sie sie brauchen.',
  },
  {
    en: 'Look back at this year and be proud of how far you came.',
    de: 'Schauen Sie auf dieses Jahr zurück und seien Sie stolz auf Ihren Weg.',
  },
  {
    en: 'The days are getting longer again. May yours get lighter, too.',
    de: 'Die Tage werden wieder länger. Mögen Ihre auch heller werden.',
  },
  {
    en: 'Peace for your home, and for every home far away.',
    de: 'Frieden für Ihr Zuhause und für jedes Zuhause in der Ferne.',
  },
];

// Draw from a shuffled bag, so that no wish comes back before all were read.
let bag: number[] = [];
let last = -1;
export function drawWish(): number {
  if (!bag.length) {
    bag = WISHES.map((_, i) => i);
    for (let i = bag.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [bag[i], bag[j]] = [bag[j], bag[i]];
    }
    if (bag[bag.length - 1] === last) bag.reverse();
  }
  last = bag.pop()!;
  return last;
}
