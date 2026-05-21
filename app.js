// ─── Move definitions ──────────────────────────────────────────────────────────
const MOVES = [
  { name: 'Lymphatic Hops',       anim: 'lymphaticHops' },
  { name: 'Body Waves',           anim: 'bodyWaves' },
  { name: 'Arm Swings',           anim: 'armSwings' },
  { name: 'Trunk Twists',         anim: 'trunkTwists' },
  { name: 'Forward Arm Swings',   anim: 'forwardArmSwings' },
  { name: 'Backward Arm Swings',  anim: 'backwardArmSwings' },
  { name: 'Golf Swings',          anim: 'golfSwings' },
  { name: 'Marches',              anim: 'marches' },
  { name: 'Tiptoe Arm Swings',    anim: 'tiptoeArmSwings' },
  { name: 'Twist the Waist',      anim: 'twistWaist' },
  { name: 'Ballet Squats',        anim: 'balletSquats' },
  { name: 'Wide Arm Stepback',    anim: 'wideArmStepback' },
  { name: 'Stepback Body Waves',  anim: 'stepbackBodyWaves' },
  { name: 'Jump Rope',            anim: 'jumpRope' },
  { name: 'Pushups',              anim: 'pushups' },
];

const MOVE_DURATION = 60;
const REST_DURATION = 10;

// ─── SVG animation frames ─────────────────────────────────────────────────────
// Each move has 2 frames rendered as SVG path strings.
// Stick figure anatomy:
//   head: circle cx=100 cy=40 r=18
//   neck: line 100,58 → 100,80
//   torso: line 100,80 → 100,150
//   hips: line 70,150 → 130,150
//   L-leg: two segments from 70,150
//   R-leg: two segments from 130,150
//   L-arm: two segments from 100,90
//   R-arm: two segments from 100,90

function svgFrame(parts) {
  return `
    <circle cx="100" cy="40" r="18" fill="none" stroke="#6c8fff" stroke-width="4"/>
    ${parts}
  `;
}

const FRAMES = {
  lymphaticHops: [
    svgFrame(`
      <line x1="100" y1="58" x2="100" y2="80" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="80" x2="100" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="150" x2="125" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="150" x2="65" y2="210" stroke="#6c8fff" stroke-width="3"/>
      <line x1="65" y1="210" x2="70" y2="260" stroke="#6c8fff" stroke-width="3"/>
      <line x1="125" y1="150" x2="135" y2="210" stroke="#6c8fff" stroke-width="3"/>
      <line x1="135" y1="210" x2="130" y2="260" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="60" y2="120" stroke="#6c8fff" stroke-width="3"/>
      <line x1="60" y1="120" x2="45" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="140" y2="120" stroke="#6c8fff" stroke-width="3"/>
      <line x1="140" y1="120" x2="155" y2="150" stroke="#6c8fff" stroke-width="3"/>
    `),
    svgFrame(`
      <line x1="100" y1="58" x2="100" y2="80" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="80" x2="100" y2="145" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="145" x2="125" y2="145" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="145" x2="60" y2="195" stroke="#6c8fff" stroke-width="3"/>
      <line x1="60" y1="195" x2="55" y2="245" stroke="#6c8fff" stroke-width="3"/>
      <line x1="125" y1="145" x2="140" y2="195" stroke="#6c8fff" stroke-width="3"/>
      <line x1="140" y1="195" x2="145" y2="245" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="55" y2="110" stroke="#6c8fff" stroke-width="3"/>
      <line x1="55" y1="110" x2="40" y2="135" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="145" y2="110" stroke="#6c8fff" stroke-width="3"/>
      <line x1="145" y1="110" x2="160" y2="135" stroke="#6c8fff" stroke-width="3"/>
    `),
  ],

  bodyWaves: [
    svgFrame(`
      <line x1="100" y1="58" x2="100" y2="80" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="80" x2="105" y2="120" stroke="#6c8fff" stroke-width="3"/>
      <line x1="105" y1="120" x2="100" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="150" x2="125" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="150" x2="72" y2="210" stroke="#6c8fff" stroke-width="3"/>
      <line x1="72" y1="210" x2="70" y2="260" stroke="#6c8fff" stroke-width="3"/>
      <line x1="125" y1="150" x2="128" y2="210" stroke="#6c8fff" stroke-width="3"/>
      <line x1="128" y1="210" x2="130" y2="260" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="60" y2="115" stroke="#6c8fff" stroke-width="3"/>
      <line x1="60" y1="115" x2="45" y2="140" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="140" y2="115" stroke="#6c8fff" stroke-width="3"/>
      <line x1="140" y1="115" x2="155" y2="140" stroke="#6c8fff" stroke-width="3"/>
    `),
    svgFrame(`
      <line x1="100" y1="58" x2="100" y2="80" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="80" x2="95" y2="120" stroke="#6c8fff" stroke-width="3"/>
      <line x1="95" y1="120" x2="100" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="150" x2="125" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="150" x2="72" y2="210" stroke="#6c8fff" stroke-width="3"/>
      <line x1="72" y1="210" x2="70" y2="260" stroke="#6c8fff" stroke-width="3"/>
      <line x1="125" y1="150" x2="128" y2="210" stroke="#6c8fff" stroke-width="3"/>
      <line x1="128" y1="210" x2="130" y2="260" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="60" y2="115" stroke="#6c8fff" stroke-width="3"/>
      <line x1="60" y1="115" x2="45" y2="140" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="140" y2="115" stroke="#6c8fff" stroke-width="3"/>
      <line x1="140" y1="115" x2="155" y2="140" stroke="#6c8fff" stroke-width="3"/>
    `),
  ],

  armSwings: [
    svgFrame(`
      <line x1="100" y1="58" x2="100" y2="80" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="80" x2="100" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="150" x2="125" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="150" x2="72" y2="215" stroke="#6c8fff" stroke-width="3"/>
      <line x1="72" y1="215" x2="70" y2="265" stroke="#6c8fff" stroke-width="3"/>
      <line x1="125" y1="150" x2="128" y2="215" stroke="#6c8fff" stroke-width="3"/>
      <line x1="128" y1="215" x2="130" y2="265" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="40" y2="80" stroke="#6c8fff" stroke-width="3"/>
      <line x1="40" y1="80" x2="20" y2="90" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="160" y2="80" stroke="#6c8fff" stroke-width="3"/>
      <line x1="160" y1="80" x2="180" y2="90" stroke="#6c8fff" stroke-width="3"/>
    `),
    svgFrame(`
      <line x1="100" y1="58" x2="100" y2="80" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="80" x2="100" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="150" x2="125" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="150" x2="72" y2="215" stroke="#6c8fff" stroke-width="3"/>
      <line x1="72" y1="215" x2="70" y2="265" stroke="#6c8fff" stroke-width="3"/>
      <line x1="125" y1="150" x2="128" y2="215" stroke="#6c8fff" stroke-width="3"/>
      <line x1="128" y1="215" x2="130" y2="265" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="40" y2="110" stroke="#6c8fff" stroke-width="3"/>
      <line x1="40" y1="110" x2="20" y2="120" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="160" y2="110" stroke="#6c8fff" stroke-width="3"/>
      <line x1="160" y1="110" x2="180" y2="120" stroke="#6c8fff" stroke-width="3"/>
    `),
  ],

  trunkTwists: [
    svgFrame(`
      <line x1="100" y1="58" x2="100" y2="80" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="80" x2="100" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="150" x2="125" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="150" x2="72" y2="215" stroke="#6c8fff" stroke-width="3"/>
      <line x1="72" y1="215" x2="70" y2="265" stroke="#6c8fff" stroke-width="3"/>
      <line x1="125" y1="150" x2="128" y2="215" stroke="#6c8fff" stroke-width="3"/>
      <line x1="128" y1="215" x2="130" y2="265" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="50" y2="75" stroke="#6c8fff" stroke-width="3"/>
      <line x1="50" y1="75" x2="25" y2="75" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="130" y2="115" stroke="#6c8fff" stroke-width="3"/>
      <line x1="130" y1="115" x2="150" y2="130" stroke="#6c8fff" stroke-width="3"/>
    `),
    svgFrame(`
      <line x1="100" y1="58" x2="100" y2="80" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="80" x2="100" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="150" x2="125" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="150" x2="72" y2="215" stroke="#6c8fff" stroke-width="3"/>
      <line x1="72" y1="215" x2="70" y2="265" stroke="#6c8fff" stroke-width="3"/>
      <line x1="125" y1="150" x2="128" y2="215" stroke="#6c8fff" stroke-width="3"/>
      <line x1="128" y1="215" x2="130" y2="265" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="70" y2="115" stroke="#6c8fff" stroke-width="3"/>
      <line x1="70" y1="115" x2="50" y2="130" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="150" y2="75" stroke="#6c8fff" stroke-width="3"/>
      <line x1="150" y1="75" x2="175" y2="75" stroke="#6c8fff" stroke-width="3"/>
    `),
  ],

  forwardArmSwings: [
    svgFrame(`
      <line x1="100" y1="58" x2="100" y2="80" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="80" x2="100" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="150" x2="125" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="150" x2="72" y2="215" stroke="#6c8fff" stroke-width="3"/>
      <line x1="72" y1="215" x2="70" y2="265" stroke="#6c8fff" stroke-width="3"/>
      <line x1="125" y1="150" x2="128" y2="215" stroke="#6c8fff" stroke-width="3"/>
      <line x1="128" y1="215" x2="130" y2="265" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="80" y2="60" stroke="#6c8fff" stroke-width="3"/>
      <line x1="80" y1="60" x2="75" y2="30" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="120" y2="60" stroke="#6c8fff" stroke-width="3"/>
      <line x1="120" y1="60" x2="125" y2="30" stroke="#6c8fff" stroke-width="3"/>
    `),
    svgFrame(`
      <line x1="100" y1="58" x2="100" y2="80" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="80" x2="100" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="150" x2="125" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="150" x2="72" y2="215" stroke="#6c8fff" stroke-width="3"/>
      <line x1="72" y1="215" x2="70" y2="265" stroke="#6c8fff" stroke-width="3"/>
      <line x1="125" y1="150" x2="128" y2="215" stroke="#6c8fff" stroke-width="3"/>
      <line x1="128" y1="215" x2="130" y2="265" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="75" y2="120" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="120" x2="65" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="125" y2="120" stroke="#6c8fff" stroke-width="3"/>
      <line x1="125" y1="120" x2="135" y2="150" stroke="#6c8fff" stroke-width="3"/>
    `),
  ],

  backwardArmSwings: [
    svgFrame(`
      <line x1="100" y1="58" x2="100" y2="80" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="80" x2="100" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="150" x2="125" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="150" x2="72" y2="215" stroke="#6c8fff" stroke-width="3"/>
      <line x1="72" y1="215" x2="70" y2="265" stroke="#6c8fff" stroke-width="3"/>
      <line x1="125" y1="150" x2="128" y2="215" stroke="#6c8fff" stroke-width="3"/>
      <line x1="128" y1="215" x2="130" y2="265" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="75" y2="120" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="120" x2="65" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="125" y2="120" stroke="#6c8fff" stroke-width="3"/>
      <line x1="125" y1="120" x2="135" y2="150" stroke="#6c8fff" stroke-width="3"/>
    `),
    svgFrame(`
      <line x1="100" y1="58" x2="100" y2="80" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="80" x2="100" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="150" x2="125" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="150" x2="72" y2="215" stroke="#6c8fff" stroke-width="3"/>
      <line x1="72" y1="215" x2="70" y2="265" stroke="#6c8fff" stroke-width="3"/>
      <line x1="125" y1="150" x2="128" y2="215" stroke="#6c8fff" stroke-width="3"/>
      <line x1="128" y1="215" x2="130" y2="265" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="70" y2="65" stroke="#6c8fff" stroke-width="3"/>
      <line x1="70" y1="65" x2="55" y2="45" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="130" y2="65" stroke="#6c8fff" stroke-width="3"/>
      <line x1="130" y1="65" x2="145" y2="45" stroke="#6c8fff" stroke-width="3"/>
    `),
  ],

  golfSwings: [
    svgFrame(`
      <line x1="100" y1="58" x2="102" y2="80" stroke="#6c8fff" stroke-width="3"/>
      <line x1="102" y1="80" x2="108" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="80" y1="150" x2="130" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="80" y1="150" x2="75" y2="215" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="215" x2="72" y2="265" stroke="#6c8fff" stroke-width="3"/>
      <line x1="130" y1="150" x2="132" y2="215" stroke="#6c8fff" stroke-width="3"/>
      <line x1="132" y1="215" x2="133" y2="265" stroke="#6c8fff" stroke-width="3"/>
      <line x1="102" y1="90" x2="50" y2="70" stroke="#6c8fff" stroke-width="3"/>
      <line x1="50" y1="70" x2="20" y2="60" stroke="#6c8fff" stroke-width="3"/>
      <line x1="102" y1="90" x2="140" y2="110" stroke="#6c8fff" stroke-width="3"/>
      <line x1="140" y1="110" x2="165" y2="130" stroke="#6c8fff" stroke-width="3"/>
    `),
    svgFrame(`
      <line x1="100" y1="58" x2="98" y2="80" stroke="#6c8fff" stroke-width="3"/>
      <line x1="98" y1="80" x2="92" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="70" y1="150" x2="120" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="70" y1="150" x2="68" y2="215" stroke="#6c8fff" stroke-width="3"/>
      <line x1="68" y1="215" x2="67" y2="265" stroke="#6c8fff" stroke-width="3"/>
      <line x1="120" y1="150" x2="125" y2="215" stroke="#6c8fff" stroke-width="3"/>
      <line x1="125" y1="215" x2="128" y2="265" stroke="#6c8fff" stroke-width="3"/>
      <line x1="98" y1="90" x2="60" y2="110" stroke="#6c8fff" stroke-width="3"/>
      <line x1="60" y1="110" x2="35" y2="130" stroke="#6c8fff" stroke-width="3"/>
      <line x1="98" y1="90" x2="150" y2="70" stroke="#6c8fff" stroke-width="3"/>
      <line x1="150" y1="70" x2="180" y2="60" stroke="#6c8fff" stroke-width="3"/>
    `),
  ],

  marches: [
    svgFrame(`
      <line x1="100" y1="58" x2="100" y2="80" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="80" x2="100" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="150" x2="125" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="150" x2="65" y2="195" stroke="#6c8fff" stroke-width="3"/>
      <line x1="65" y1="195" x2="60" y2="230" stroke="#6c8fff" stroke-width="3"/>
      <line x1="125" y1="150" x2="128" y2="210" stroke="#6c8fff" stroke-width="3"/>
      <line x1="128" y1="210" x2="130" y2="260" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="55" y2="110" stroke="#6c8fff" stroke-width="3"/>
      <line x1="55" y1="110" x2="40" y2="140" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="145" y2="100" stroke="#6c8fff" stroke-width="3"/>
      <line x1="145" y1="100" x2="160" y2="120" stroke="#6c8fff" stroke-width="3"/>
    `),
    svgFrame(`
      <line x1="100" y1="58" x2="100" y2="80" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="80" x2="100" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="150" x2="125" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="150" x2="72" y2="210" stroke="#6c8fff" stroke-width="3"/>
      <line x1="72" y1="210" x2="70" y2="260" stroke="#6c8fff" stroke-width="3"/>
      <line x1="125" y1="150" x2="135" y2="195" stroke="#6c8fff" stroke-width="3"/>
      <line x1="135" y1="195" x2="140" y2="230" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="55" y2="100" stroke="#6c8fff" stroke-width="3"/>
      <line x1="55" y1="100" x2="40" y2="120" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="145" y2="110" stroke="#6c8fff" stroke-width="3"/>
      <line x1="145" y1="110" x2="160" y2="140" stroke="#6c8fff" stroke-width="3"/>
    `),
  ],

  tiptoeArmSwings: [
    svgFrame(`
      <line x1="100" y1="58" x2="100" y2="80" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="80" x2="100" y2="145" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="145" x2="125" y2="145" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="145" x2="72" y2="205" stroke="#6c8fff" stroke-width="3"/>
      <line x1="72" y1="205" x2="68" y2="255" stroke="#6c8fff" stroke-width="3"/>
      <line x1="125" y1="145" x2="128" y2="205" stroke="#6c8fff" stroke-width="3"/>
      <line x1="128" y1="205" x2="132" y2="255" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="45" y2="75" stroke="#6c8fff" stroke-width="3"/>
      <line x1="45" y1="75" x2="20" y2="65" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="155" y2="75" stroke="#6c8fff" stroke-width="3"/>
      <line x1="155" y1="75" x2="180" y2="65" stroke="#6c8fff" stroke-width="3"/>
    `),
    svgFrame(`
      <line x1="100" y1="58" x2="100" y2="80" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="80" x2="100" y2="140" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="140" x2="125" y2="140" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="140" x2="72" y2="200" stroke="#6c8fff" stroke-width="3"/>
      <line x1="72" y1="200" x2="65" y2="248" stroke="#6c8fff" stroke-width="3"/>
      <line x1="125" y1="140" x2="128" y2="200" stroke="#6c8fff" stroke-width="3"/>
      <line x1="128" y1="200" x2="135" y2="248" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="45" y2="110" stroke="#6c8fff" stroke-width="3"/>
      <line x1="45" y1="110" x2="20" y2="125" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="155" y2="110" stroke="#6c8fff" stroke-width="3"/>
      <line x1="155" y1="110" x2="180" y2="125" stroke="#6c8fff" stroke-width="3"/>
    `),
  ],

  twistWaist: [
    svgFrame(`
      <line x1="100" y1="58" x2="100" y2="80" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="80" x2="100" y2="115" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="115" x2="85" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="65" y1="150" x2="115" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="65" y1="150" x2="62" y2="215" stroke="#6c8fff" stroke-width="3"/>
      <line x1="62" y1="215" x2="60" y2="265" stroke="#6c8fff" stroke-width="3"/>
      <line x1="115" y1="150" x2="118" y2="215" stroke="#6c8fff" stroke-width="3"/>
      <line x1="118" y1="215" x2="120" y2="265" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="55" y2="80" stroke="#6c8fff" stroke-width="3"/>
      <line x1="55" y1="80" x2="30" y2="80" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="135" y2="110" stroke="#6c8fff" stroke-width="3"/>
      <line x1="135" y1="110" x2="155" y2="125" stroke="#6c8fff" stroke-width="3"/>
    `),
    svgFrame(`
      <line x1="100" y1="58" x2="100" y2="80" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="80" x2="100" y2="115" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="115" x2="115" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="85" y1="150" x2="135" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="85" y1="150" x2="82" y2="215" stroke="#6c8fff" stroke-width="3"/>
      <line x1="82" y1="215" x2="80" y2="265" stroke="#6c8fff" stroke-width="3"/>
      <line x1="135" y1="150" x2="138" y2="215" stroke="#6c8fff" stroke-width="3"/>
      <line x1="138" y1="215" x2="140" y2="265" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="65" y2="110" stroke="#6c8fff" stroke-width="3"/>
      <line x1="65" y1="110" x2="45" y2="125" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="145" y2="80" stroke="#6c8fff" stroke-width="3"/>
      <line x1="145" y1="80" x2="170" y2="80" stroke="#6c8fff" stroke-width="3"/>
    `),
  ],

  balletSquats: [
    svgFrame(`
      <line x1="100" y1="58" x2="100" y2="80" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="80" x2="100" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="70" y1="150" x2="130" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="70" y1="150" x2="50" y2="210" stroke="#6c8fff" stroke-width="3"/>
      <line x1="50" y1="210" x2="35" y2="260" stroke="#6c8fff" stroke-width="3"/>
      <line x1="130" y1="150" x2="150" y2="210" stroke="#6c8fff" stroke-width="3"/>
      <line x1="150" y1="210" x2="165" y2="260" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="45" y2="80" stroke="#6c8fff" stroke-width="3"/>
      <line x1="45" y1="80" x2="20" y2="80" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="155" y2="80" stroke="#6c8fff" stroke-width="3"/>
      <line x1="155" y1="80" x2="180" y2="80" stroke="#6c8fff" stroke-width="3"/>
    `),
    svgFrame(`
      <line x1="100" y1="58" x2="100" y2="80" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="80" x2="100" y2="145" stroke="#6c8fff" stroke-width="3"/>
      <line x1="65" y1="145" x2="135" y2="145" stroke="#6c8fff" stroke-width="3"/>
      <line x1="65" y1="145" x2="42" y2="195" stroke="#6c8fff" stroke-width="3"/>
      <line x1="42" y1="195" x2="28" y2="245" stroke="#6c8fff" stroke-width="3"/>
      <line x1="135" y1="145" x2="158" y2="195" stroke="#6c8fff" stroke-width="3"/>
      <line x1="158" y1="195" x2="172" y2="245" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="45" y2="100" stroke="#6c8fff" stroke-width="3"/>
      <line x1="45" y1="100" x2="20" y2="110" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="155" y2="100" stroke="#6c8fff" stroke-width="3"/>
      <line x1="155" y1="100" x2="180" y2="110" stroke="#6c8fff" stroke-width="3"/>
    `),
  ],

  wideArmStepback: [
    svgFrame(`
      <line x1="100" y1="58" x2="100" y2="80" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="80" x2="100" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="150" x2="125" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="150" x2="70" y2="210" stroke="#6c8fff" stroke-width="3"/>
      <line x1="70" y1="210" x2="65" y2="260" stroke="#6c8fff" stroke-width="3"/>
      <line x1="125" y1="150" x2="148" y2="205" stroke="#6c8fff" stroke-width="3"/>
      <line x1="148" y1="205" x2="160" y2="255" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="40" y2="70" stroke="#6c8fff" stroke-width="3"/>
      <line x1="40" y1="70" x2="15" y2="65" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="160" y2="70" stroke="#6c8fff" stroke-width="3"/>
      <line x1="160" y1="70" x2="185" y2="65" stroke="#6c8fff" stroke-width="3"/>
    `),
    svgFrame(`
      <line x1="100" y1="58" x2="100" y2="80" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="80" x2="100" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="150" x2="125" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="150" x2="52" y2="205" stroke="#6c8fff" stroke-width="3"/>
      <line x1="52" y1="205" x2="40" y2="255" stroke="#6c8fff" stroke-width="3"/>
      <line x1="125" y1="150" x2="130" y2="210" stroke="#6c8fff" stroke-width="3"/>
      <line x1="130" y1="210" x2="135" y2="260" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="40" y2="95" stroke="#6c8fff" stroke-width="3"/>
      <line x1="40" y1="95" x2="15" y2="100" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="160" y2="95" stroke="#6c8fff" stroke-width="3"/>
      <line x1="160" y1="95" x2="185" y2="100" stroke="#6c8fff" stroke-width="3"/>
    `),
  ],

  stepbackBodyWaves: [
    svgFrame(`
      <line x1="100" y1="58" x2="100" y2="80" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="80" x2="105" y2="115" stroke="#6c8fff" stroke-width="3"/>
      <line x1="105" y1="115" x2="100" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="150" x2="125" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="150" x2="70" y2="210" stroke="#6c8fff" stroke-width="3"/>
      <line x1="70" y1="210" x2="65" y2="260" stroke="#6c8fff" stroke-width="3"/>
      <line x1="125" y1="150" x2="148" y2="205" stroke="#6c8fff" stroke-width="3"/>
      <line x1="148" y1="205" x2="160" y2="255" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="60" y2="110" stroke="#6c8fff" stroke-width="3"/>
      <line x1="60" y1="110" x2="42" y2="135" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="140" y2="110" stroke="#6c8fff" stroke-width="3"/>
      <line x1="140" y1="110" x2="158" y2="135" stroke="#6c8fff" stroke-width="3"/>
    `),
    svgFrame(`
      <line x1="100" y1="58" x2="100" y2="80" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="80" x2="95" y2="115" stroke="#6c8fff" stroke-width="3"/>
      <line x1="95" y1="115" x2="100" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="150" x2="125" y2="150" stroke="#6c8fff" stroke-width="3"/>
      <line x1="75" y1="150" x2="52" y2="205" stroke="#6c8fff" stroke-width="3"/>
      <line x1="52" y1="205" x2="40" y2="255" stroke="#6c8fff" stroke-width="3"/>
      <line x1="125" y1="150" x2="130" y2="210" stroke="#6c8fff" stroke-width="3"/>
      <line x1="130" y1="210" x2="135" y2="260" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="60" y2="110" stroke="#6c8fff" stroke-width="3"/>
      <line x1="60" y1="110" x2="42" y2="135" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="140" y2="110" stroke="#6c8fff" stroke-width="3"/>
      <line x1="140" y1="110" x2="158" y2="135" stroke="#6c8fff" stroke-width="3"/>
    `),
  ],

  jumpRope: [
    svgFrame(`
      <line x1="100" y1="58" x2="100" y2="80" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="80" x2="100" y2="148" stroke="#6c8fff" stroke-width="3"/>
      <line x1="76" y1="148" x2="124" y2="148" stroke="#6c8fff" stroke-width="3"/>
      <line x1="76" y1="148" x2="73" y2="208" stroke="#6c8fff" stroke-width="3"/>
      <line x1="73" y1="208" x2="70" y2="255" stroke="#6c8fff" stroke-width="3"/>
      <line x1="124" y1="148" x2="127" y2="208" stroke="#6c8fff" stroke-width="3"/>
      <line x1="127" y1="208" x2="130" y2="255" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="60" y2="110" stroke="#6c8fff" stroke-width="3"/>
      <line x1="60" y1="110" x2="45" y2="140" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="140" y2="110" stroke="#6c8fff" stroke-width="3"/>
      <line x1="140" y1="110" x2="155" y2="140" stroke="#6c8fff" stroke-width="3"/>
      <path d="M 45 140 Q 100 280 155 140" fill="none" stroke="#a78bfa" stroke-width="2" stroke-dasharray="4,3"/>
    `),
    svgFrame(`
      <line x1="100" y1="58" x2="100" y2="80" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="80" x2="100" y2="143" stroke="#6c8fff" stroke-width="3"/>
      <line x1="76" y1="143" x2="124" y2="143" stroke="#6c8fff" stroke-width="3"/>
      <line x1="76" y1="143" x2="73" y2="203" stroke="#6c8fff" stroke-width="3"/>
      <line x1="73" y1="203" x2="68" y2="250" stroke="#6c8fff" stroke-width="3"/>
      <line x1="124" y1="143" x2="127" y2="203" stroke="#6c8fff" stroke-width="3"/>
      <line x1="127" y1="203" x2="132" y2="250" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="60" y2="105" stroke="#6c8fff" stroke-width="3"/>
      <line x1="60" y1="105" x2="45" y2="130" stroke="#6c8fff" stroke-width="3"/>
      <line x1="100" y1="90" x2="140" y2="105" stroke="#6c8fff" stroke-width="3"/>
      <line x1="140" y1="105" x2="155" y2="130" stroke="#6c8fff" stroke-width="3"/>
      <path d="M 45 130 Q 100 10 155 130" fill="none" stroke="#a78bfa" stroke-width="2" stroke-dasharray="4,3"/>
    `),
  ],

  pushups: [
    // Frame 1: up position (plank)
    `<circle cx="50" cy="110" r="18" fill="none" stroke="#6c8fff" stroke-width="4"/>
     <line x1="50" y1="128" x2="50" y2="148" stroke="#6c8fff" stroke-width="3"/>
     <line x1="50" y1="138" x2="155" y2="138" stroke="#6c8fff" stroke-width="3"/>
     <line x1="100" y1="138" x2="105" y2="160" stroke="#6c8fff" stroke-width="3"/>
     <line x1="105" y1="160" x2="108" y2="185" stroke="#6c8fff" stroke-width="3"/>
     <line x1="155" y1="138" x2="158" y2="175" stroke="#6c8fff" stroke-width="3"/>
     <line x1="158" y1="175" x2="165" y2="200" stroke="#6c8fff" stroke-width="3"/>
     <line x1="50" y1="148" x2="30" y2="185" stroke="#6c8fff" stroke-width="3"/>
     <line x1="30" y1="185" x2="20" y2="200" stroke="#6c8fff" stroke-width="3"/>`,
    // Frame 2: down position
    `<circle cx="50" cy="130" r="18" fill="none" stroke="#6c8fff" stroke-width="4"/>
     <line x1="50" y1="148" x2="50" y2="168" stroke="#6c8fff" stroke-width="3"/>
     <line x1="50" y1="158" x2="155" y2="148" stroke="#6c8fff" stroke-width="3"/>
     <line x1="100" y1="153" x2="105" y2="175" stroke="#6c8fff" stroke-width="3"/>
     <line x1="105" y1="175" x2="108" y2="200" stroke="#6c8fff" stroke-width="3"/>
     <line x1="155" y1="148" x2="158" y2="185" stroke="#6c8fff" stroke-width="3"/>
     <line x1="158" y1="185" x2="165" y2="210" stroke="#6c8fff" stroke-width="3"/>
     <line x1="50" y1="168" x2="35" y2="200" stroke="#6c8fff" stroke-width="3"/>
     <line x1="35" y1="200" x2="25" y2="215" stroke="#6c8fff" stroke-width="3"/>`,
  ],
};

// ─── State ────────────────────────────────────────────────────────────────────
let currentMove = 0;
let secondsLeft = MOVE_DURATION;
let isResting = false;
let isPaused = false;
let tickInterval = null;
let animFrame = 0;
let animInterval = null;

// ─── DOM refs ─────────────────────────────────────────────────────────────────
const startScreen   = document.getElementById('start-screen');
const workoutScreen = document.getElementById('workout-screen');
const doneScreen    = document.getElementById('done-screen');
const startBtn      = document.getElementById('start-btn');
const pauseBtn      = document.getElementById('pause-btn');
const stopBtn       = document.getElementById('stop-btn');
const restartBtn    = document.getElementById('restart-btn');
const moveNum       = document.getElementById('move-num');
const moveName      = document.getElementById('move-name');
const figureSvg     = document.getElementById('figure-svg');
const phaseLabel    = document.getElementById('phase-label');
const timerDisplay  = document.getElementById('timer-display');
const progressBar   = document.getElementById('progress-bar');

// ─── Helpers ──────────────────────────────────────────────────────────────────
function showScreen(screen) {
  [startScreen, workoutScreen, doneScreen].forEach(s => s.classList.remove('active'));
  screen.classList.add('active');
}

function updateProgressBar() {
  const totalMoves = MOVES.length;
  const pct = (currentMove / totalMoves) * 100;
  progressBar.style.width = pct + '%';
}

function renderFrame() {
  const move = MOVES[currentMove];
  const frames = FRAMES[move.anim];
  figureSvg.innerHTML = frames[animFrame % frames.length];
}

function startAnimation() {
  stopAnimation();
  animFrame = 0;
  renderFrame();
  animInterval = setInterval(() => {
    animFrame = (animFrame + 1) % 2;
    renderFrame();
  }, 500);
}

function stopAnimation() {
  if (animInterval) { clearInterval(animInterval); animInterval = null; }
}

function updateUI() {
  const move = MOVES[currentMove];
  moveNum.textContent = currentMove + 1;
  moveName.textContent = isResting ? 'Rest' : move.name;

  phaseLabel.textContent = isResting ? 'Rest' : 'Go';
  phaseLabel.className   = isResting ? 'rest' : '';

  timerDisplay.textContent = secondsLeft;
  document.body.classList.toggle('resting', isResting);
  updateProgressBar();
}

// ─── Timer logic ──────────────────────────────────────────────────────────────
function tick() {
  secondsLeft--;
  if (secondsLeft <= 0) {
    if (isResting) {
      // Move to next exercise
      currentMove++;
      if (currentMove >= MOVES.length) {
        endWorkout();
        return;
      }
      isResting = false;
      secondsLeft = MOVE_DURATION;
      startAnimation();
    } else {
      // Start rest (unless it's the last move)
      if (currentMove >= MOVES.length - 1) {
        endWorkout();
        return;
      }
      isResting = true;
      secondsLeft = REST_DURATION;
      stopAnimation();
      figureSvg.innerHTML = '';
    }
  }
  updateUI();
}

function startTimer() {
  if (tickInterval) clearInterval(tickInterval);
  tickInterval = setInterval(tick, 1000);
}

function stopTimer() {
  if (tickInterval) { clearInterval(tickInterval); tickInterval = null; }
}

// ─── Workout lifecycle ────────────────────────────────────────────────────────
function startWorkout() {
  currentMove = 0;
  secondsLeft = MOVE_DURATION;
  isResting = false;
  isPaused = false;
  pauseBtn.textContent = 'Pause';
  showScreen(workoutScreen);
  updateProgressBar();
  updateUI();
  startAnimation();
  startTimer();
}

function endWorkout() {
  stopTimer();
  stopAnimation();
  progressBar.style.width = '100%';
  showScreen(doneScreen);
}

function togglePause() {
  isPaused = !isPaused;
  if (isPaused) {
    stopTimer();
    stopAnimation();
    pauseBtn.textContent = 'Resume';
  } else {
    if (!isResting) startAnimation();
    startTimer();
    pauseBtn.textContent = 'Pause';
  }
}

// ─── Events ───────────────────────────────────────────────────────────────────
startBtn.addEventListener('click', startWorkout);
pauseBtn.addEventListener('click', togglePause);
restartBtn.addEventListener('click', startWorkout);
stopBtn.addEventListener('click', () => {
  stopTimer();
  stopAnimation();
  showScreen(startScreen);
});
