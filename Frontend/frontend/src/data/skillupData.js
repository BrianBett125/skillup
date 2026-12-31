export const SKILLS = [
  {
    num: "01",
    title: "Ball Mastery",
    description: "Build close control and confidence with the ball.",
  },
  {
    num: "02",
    title: "First Touch",
    description: "Turn difficult passes into your next advantage.",
  },
  {
    num: "03",
    title: "Dribbling",
    description: "Change direction, tempo and body shape with purpose.",
  },
  {
    num: "04",
    title: "1v1 Skills",
    description: "Beat defenders with simple, repeatable moves.",
  },
  {
    num: "05",
    title: "Speed & Agility",
    description: "Move faster with sharper acceleration and reactions.",
  },
  {
    num: "06",
    title: "Finishing",
    description: "Become calmer and cleaner around the box.",
  },
  {
    num: "07",
    title: "Weak Foot",
    description: "Make your weaker side a real weapon.",
  },
  {
    num: "08",
    title: "Football IQ",
    description: "See the next action before it happens.",
  },
];

export const WORKOUTS = [
  {
    slug: "beginner-ball",
    level: 1,
    levelName: "BEGINNER",
    title: "Ball Control Starter",
    summary: "Your first SKILLUP session: clean touches, simple patterns, total control.",
    category: "Ball Mastery",
    duration: 14,
    totalXp: 130,
    availableInPreview: true,
    exercises: [
      {
        id: "bb-1",
        title: "Foundation Touches",
        category: "Ball Mastery",
        difficulty: "Easy",
        target: "60 sec",
        xp: 40,
        how: "Alternate inside touches with both feet. Keep the ball within one step and stay light on your toes.",
        goal: "Build a reliable first layer of close control.",
      },
      {
        id: "bb-2",
        title: "Inside–Outside Flow",
        category: "Ball Mastery",
        difficulty: "Easy",
        target: "3 × 45 sec",
        xp: 45,
        how: "Use the same foot to touch inside then outside. Keep your hips relaxed and scan forward between touches.",
        goal: "Improve rhythm and ball manipulation.",
      },
      {
        id: "bb-3",
        title: "Sole Rolls",
        category: "Ball Mastery",
        difficulty: "Easy",
        target: "3 × 30 sec",
        xp: 45,
        how: "Roll the ball across your body with the sole, then stop it with the opposite foot. Repeat smoothly.",
        goal: "Improve balance and directional control.",
      },
    ],
  },
  {
    slug: "player-first-touch",
    level: 2,
    levelName: "PLAYER",
    title: "First Touch Builder",
    summary: "Turn the first touch into the start of your next action.",
    category: "First Touch",
    duration: 18,
    totalXp: 170,
    availableInPreview: false,
    exercises: [
      {
        id: "pft-1",
        title: "Wall Receive — Open Body",
        category: "First Touch",
        difficulty: "Medium",
        target: "30 reps",
        xp: 55,
        how: "Pass against a wall, receive across your body and take the second touch forward. Alternate feet.",
        goal: "Receive away from pressure.",
      },
      {
        id: "pft-2",
        title: "Check & Receive",
        category: "First Touch",
        difficulty: "Medium",
        target: "20 reps",
        xp: 55,
        how: "Check away, step toward the pass and cushion the ball into your next running lane.",
        goal: "Create separation before receiving.",
      },
      {
        id: "pft-3",
        title: "First Touch Gates",
        category: "First Touch",
        difficulty: "Medium",
        target: "4 min",
        xp: 60,
        how: "Set two small gates. Receive, touch through a gate and reset quickly.",
        goal: "Connect touch quality to movement.",
      },
    ],
  },
  {
    slug: "advanced-1v1",
    level: 3,
    levelName: "ADVANCED",
    title: "1v1 Creator",
    summary: "Master change of pace and one decisive move.",
    category: "1v1 Skills",
    duration: 22,
    totalXp: 220,
    availableInPreview: false,
    exercises: [
      {
        id: "a1v1-1",
        title: "Scissors + Burst",
        category: "1v1 Skills",
        difficulty: "Hard",
        target: "5 × 30 sec",
        xp: 70,
        how: "Sell the scissors with your shoulders, push the ball beyond the cone and accelerate for three steps.",
        goal: "Create separation with a realistic 1v1 action.",
      },
      {
        id: "a1v1-2",
        title: "Double Move",
        category: "1v1 Skills",
        difficulty: "Hard",
        target: "4 × 45 sec",
        xp: 75,
        how: "Perform a body feint, recover the ball, then exit the opposite side with speed.",
        goal: "Chain actions without losing control.",
      },
      {
        id: "a1v1-3",
        title: "Stop–Start Duel",
        category: "1v1 Skills",
        difficulty: "Hard",
        target: "4 min",
        xp: 75,
        how: "Approach slowly, stop the ball briefly, then explode past the marker.",
        goal: "Manipulate defender timing.",
      },
    ],
  },
  {
    slug: "elite-finishing",
    level: 4,
    levelName: "ELITE",
    title: "Elite Finisher",
    summary: "Fast feet, clean contact and calm decisions inside the box.",
    category: "Finishing",
    duration: 25,
    totalXp: 255,
    availableInPreview: false,
    exercises: [
      {
        id: "ef-1",
        title: "One-Touch Finish",
        category: "Finishing",
        difficulty: "Hard",
        target: "20 reps",
        xp: 80,
        how: "Receive from an angle and finish first time. Focus on body shape and a clean plant foot.",
        goal: "Improve one-touch finishing technique.",
      },
      {
        id: "ef-2",
        title: "Across-Goal Finish",
        category: "Finishing",
        difficulty: "Hard",
        target: "16 reps",
        xp: 85,
        how: "Carry across the defender line and finish low toward the far corner.",
        goal: "Build composure and placement.",
      },
      {
        id: "ef-3",
        title: "Weak-Foot Finish",
        category: "Weak Foot",
        difficulty: "Hard",
        target: "12 reps",
        xp: 90,
        how: "Use only your weaker foot. Start close, then add distance after five clean finishes.",
        goal: "Make weak-foot finishing automatic.",
      },
    ],
  },
  {
    slug: "pro-speed",
    level: 5,
    levelName: "PRO",
    title: "Pro Speed Session",
    summary: "Acceleration, deceleration and reaction work built for football.",
    category: "Speed & Agility",
    duration: 20,
    totalXp: 270,
    availableInPreview: false,
    exercises: [
      {
        id: "ps-1",
        title: "5m Burst",
        category: "Speed & Agility",
        difficulty: "Hard",
        target: "6 reps",
        xp: 85,
        how: "Start relaxed, then explode for 5m. Rest fully between reps so every sprint is sharp.",
        goal: "Train first-step acceleration.",
      },
      {
        id: "ps-2",
        title: "Lateral Reaction",
        category: "Speed & Agility",
        difficulty: "Hard",
        target: "5 × 30 sec",
        xp: 90,
        how: "React to a visual or verbal cue and move laterally before sprinting forward.",
        goal: "Improve reaction speed and coordination.",
      },
      {
        id: "ps-3",
        title: "Cut & Go",
        category: "Speed & Agility",
        difficulty: "Hard",
        target: "6 reps",
        xp: 95,
        how: "Sprint to a cone, plant outside foot, cut at 45 degrees and accelerate away.",
        goal: "Improve football-specific change of direction.",
      },
    ],
  },
  {
    slug: "master-iq",
    level: 6,
    levelName: "MASTER",
    title: "Master The Game",
    summary: "Train your eyes, decisions and understanding—not just your feet.",
    category: "Football IQ",
    duration: 28,
    totalXp: 315,
    availableInPreview: false,
    exercises: [
      {
        id: "miq-1",
        title: "Scan Before Receive",
        category: "Football IQ",
        difficulty: "Elite",
        target: "10 min",
        xp: 100,
        how: "Before each wall pass, scan left/right, receive on the back foot and name your next action out loud.",
        goal: "Build the habit of scanning before the ball arrives.",
      },
      {
        id: "miq-2",
        title: "Third-Man Pattern",
        category: "Football IQ",
        difficulty: "Elite",
        target: "8 min",
        xp: 105,
        how: "Recreate a pass–set–move pattern with a wall or partner. Change the angle every repetition.",
        goal: "Understand third-man movement.",
      },
      {
        id: "miq-3",
        title: "Decision Reps",
        category: "Football IQ",
        difficulty: "Elite",
        target: "10 reps",
        xp: 110,
        how: "Use three cones to represent options. Choose the safest or most progressive route based on the cue.",
        goal: "Train faster decisions under constraints.",
      },
    ],
  },
];

export const DEFAULT_MISSIONS = [
  { id: "m-1", title: "Complete a Ball Mastery session", xp: 60 },
  { id: "m-2", title: "100 weak-foot touches", xp: 40 },
  { id: "m-3", title: "10 minutes of dribbling", xp: 50 },
];

export const TESTIMONIALS = [
  {
    quote: "“The structure makes it easy to train even when I only have 20 minutes.”",
    name: "MATEI",
    meta: "CM · 16",
  },
  {
    quote: "“I like seeing the XP move after every drill. It actually makes me want to come back tomorrow.”",
    name: "NOAH",
    meta: "RW · 17",
  },
  {
    quote: "“The weak-foot sessions became my favourite. Simple, but way more focused than random YouTube drills.”",
    name: "DAN",
    meta: "ST · 18",
  },
];

export const HOME_FAQS = [
  {
    q: "Do I need a gym?",
    a: "No. Most sessions are designed for a ball, a small space and simple markers. Some speed work needs a little more room.",
  },
  {
    q: "How long are workouts?",
    a: "Most sessions take 14–28 minutes. The MVP is designed around consistency rather than long sessions.",
  },
  {
    q: "Is €4.99 a subscription?",
    a: "No. The planned product price is €4.99 one-time. A real checkout provider must be connected before selling.",
  },
  {
    q: "Can I use it on my phone?",
    a: "Yes. The interface is mobile-first and includes a bottom navigation on small screens.",
  },
];

export const HELP_FAQS = [
  {
    q: "What is SKILLUP?",
    a: "A premium football training program focused on technical skills, athletic movement and football IQ.",
  },
  {
    q: "Is the €4.99 price real?",
    a: "Yes, that is the intended one-time product price. A real payment provider must be connected before accepting customer payments.",
  },
  {
    q: "Can I train at home?",
    a: "Many drills need only a football and a small space. Sessions are designed to be practical and repeatable.",
  },
  {
    q: "How does XP work?",
    a: "Every completed exercise gives XP. XP advances your player level and supports streaks and achievements.",
  },
  {
    q: "Will I receive an email after buying?",
    a: "Yes once a transactional email provider is configured and the payment webhook confirms a successful purchase.",
  },
  {
    q: "What happens to my progress?",
    a: "The MVP uses local browser storage. Production should use Supabase so progress follows the user across devices.",
  },
];

export const POSITIONS = ["GK", "CB", "LB", "RB", "CM", "CAM", "CDM", "LW", "RW", "ST"];

export const EXPERIENCE_LEVELS = ["BEGINNER", "PLAYER", "ADVANCED"];

export const MAIN_GOALS = [
  "Ball mastery",
  "First touch",
  "Dribbling",
  "Finishing",
  "Weak foot",
  "Football IQ",
];

export const INITIAL_ACHIEVEMENTS = [
  { id: "first-step", title: "FIRST STEP", subtitle: "Profile created" },
  { id: "streak-3", title: "3 DAY STREAK", subtitle: "Milestone unlocked" },
  { id: "touches-100", title: "100 TOUCHES", subtitle: "Milestone unlocked" },
];
