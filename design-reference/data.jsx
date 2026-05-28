/* Mock data for the studio prototype */

const HISTORY = [
  {
    id: "h1",
    prompt: "Un lion blanc majestueux marche dans une forêt brumeuse au lever du soleil, lumière dorée filtrant entre les arbres",
    title: "Lion blanc · forêt brumeuse",
    ago: "il y a 4 min",
    format: "9:16",
    duration: "10s",
    style: "Cinématique",
    status: "done",
    // Synthesized "frame" via CSS gradients — placeholders, not real assets
    thumb: {
      hue: 38,
      sat: 70,
      grad: "linear-gradient(165deg, #2a1d10 0%, #6b4117 35%, #d49a55 60%, #f5d28a 100%)"
    }
  },
  {
    id: "h2",
    prompt: "Vue aérienne d'une ville futuriste la nuit, néons violets et reflets sur la pluie, ambiance cyberpunk dense",
    title: "Cyberville nocturne aérienne",
    ago: "il y a 12 min",
    format: "16:9",
    duration: "5s",
    style: "Futuriste",
    status: "done",
    thumb: {
      hue: 280,
      grad: "linear-gradient(180deg, #0d0b22 0%, #2a1855 40%, #6b2bb8 65%, #d048d8 100%)"
    }
  },
  {
    id: "h3",
    prompt: "Une tasse de café fumant sur une table en bois, lumière du matin par la fenêtre, ambiance chaleureuse",
    title: "Café fumant · matin",
    ago: "il y a 27 min",
    format: "1:1",
    duration: "5s",
    style: "Naturel",
    status: "done",
    thumb: {
      hue: 28,
      grad: "linear-gradient(155deg, #1d150d 0%, #573d24 50%, #b08653 100%)"
    }
  },
  {
    id: "h4",
    prompt: "Une astronaute flotte dans l'espace, la Terre en arrière-plan, étoiles scintillantes, plan large",
    title: "Astronaute · espace",
    ago: "hier · 18:42",
    format: "16:9",
    duration: "10s",
    style: "Cinématique",
    status: "done",
    thumb: {
      hue: 220,
      grad: "radial-gradient(circle at 70% 30%, #4d80ff 0%, #1a2b5e 30%, #07091a 80%)"
    }
  },
  {
    id: "h5",
    prompt: "Bottle of perfume rotating on glossy marble, soft pink lighting, luxury product shot",
    title: "Parfum · marbre rose",
    ago: "hier · 14:08",
    format: "9:16",
    duration: "5s",
    style: "Publicité",
    status: "done",
    thumb: {
      hue: 340,
      grad: "linear-gradient(160deg, #f4c7d8 0%, #d76699 50%, #6b1b3e 100%)"
    }
  },
  {
    id: "h6",
    prompt: "Anime girl with silver hair watching falling cherry blossoms, soft pastel sky, gentle wind",
    title: "Anime · pétales de cerisier",
    ago: "il y a 2 j",
    format: "9:16",
    duration: "10s",
    style: "Anime",
    status: "done",
    thumb: {
      hue: 320,
      grad: "linear-gradient(180deg, #f7d3e6 0%, #e8a3c8 45%, #b56fa5 100%)"
    }
  },
  {
    id: "h7",
    prompt: "A whale swims through clouds, surreal sky, dreamlike scale, soft blue and lilac tones",
    title: "Baleine dans les nuages",
    ago: "il y a 3 j",
    format: "16:9",
    duration: "15s",
    style: "Dramatique",
    status: "done",
    thumb: {
      hue: 240,
      grad: "linear-gradient(180deg, #d8d3ee 0%, #8c8acc 50%, #3a3776 100%)"
    }
  },
  {
    id: "h8",
    prompt: "Vintage car driving down empty desert road at sunset, dust trailing behind, warm orange sky",
    title: "Voiture vintage · désert",
    ago: "il y a 5 j",
    format: "16:9",
    duration: "10s",
    style: "Vintage",
    status: "done",
    thumb: {
      hue: 18,
      grad: "linear-gradient(180deg, #f5b366 0%, #c66b3a 45%, #4a1f0e 100%)"
    }
  }
];

const STYLES = ["Auto", "Cinématique", "Publicité", "Anime", "Naturel", "Dramatique", "Futuriste", "Vintage"];
const FORMATS = [
  { id: "9:16", label: "9:16", desc: "Vertical", w: 9, h: 16 },
  { id: "16:9", label: "16:9", desc: "Horizontal", w: 16, h: 9 },
  { id: "1:1",  label: "1:1",  desc: "Carré", w: 1, h: 1 }
];
const DURATIONS = [
  { id: 5,  cost: 1 },
  { id: 10, cost: 2 },
  { id: 15, cost: 3 },
  { id: 20, cost: 4 }
];

window.HISTORY = HISTORY;
window.STYLES = STYLES;
window.FORMATS = FORMATS;
window.DURATIONS = DURATIONS;
