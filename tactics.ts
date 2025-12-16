// lib/tactics.ts

import { TacticDefinition } from '../types/game';

export const TACTICS_LIBRARY: Record<string, TacticDefinition> = {
  FALSE_URGENCY: {
    name: "False Urgency",
    aliases: ["urgency", "time pressure", "deadline pressure", "limited time"],
    description: "Creating artificial time constraints to force immediate decisions",
    examples: [
      "This price is only good until I walk out the door",
      "I can only hold this rate until 5pm today",
      "My manager needs an answer in the next hour"
    ],
    psychology: "Exploits loss aversion and fear of missing out. Time pressure reduces cognitive processing, leading to emotional decisions.",
    counters: [
      "I don't make financial decisions under artificial time pressure.",
      "If the deal isn't available tomorrow, it wasn't right for me.",
      "Real value doesn't expire in an hour."
    ]
  },
  
  SCARCITY: {
    name: "Scarcity",
    aliases: ["limited supply", "running out", "last one", "only a few left"],
    description: "Claiming limited availability to create fear of missing out",
    examples: [
      "We only have two install slots left this month",
      "This is the last unit at this price",
      "The manufacturer is discontinuing this model"
    ],
    psychology: "Scarcity increases perceived value. We want what we might not be able to have.",
    counters: [
      "If it sells out, I'll find an alternative.",
      "Artificial scarcity doesn't change my decision timeline.",
      "I'd rather miss a deal than make a rushed decision."
    ]
  },
  
  FEAR_APPEAL: {
    name: "Fear Appeal",
    aliases: ["fear", "scare tactics", "safety fear", "FUD", "fear mongering"],
    description: "Triggering anxiety about safety, loss, or negative consequences",
    examples: [
      "Your family sleeps in this house during hurricanes",
      "That window becomes a guillotine in a Cat 4",
      "Do you want to risk your children's safety?"
    ],
    psychology: "Fear activates the amygdala, bypassing rational thought. We'll pay almost anything to protect loved ones.",
    counters: [
      "I appreciate the concern, but fear doesn't help me make good decisions.",
      "Let's focus on facts, not worst-case scenarios.",
      "I'll assess my own risk tolerance, thank you."
    ]
  },
  
  GUILT_TRIP: {
    name: "Guilt Trip",
    aliases: ["guilt", "obligation", "personal appeal", "wasted time"],
    description: "Making you feel personally obligated to the salesperson",
    examples: [
      "I drove 45 minutes to be here",
      "I've spent all morning with you",
      "The least you can do is give me an answer"
    ],
    psychology: "Reciprocity norm — we feel obligated to return favors. Salespeople exploit this by 'investing' time.",
    counters: [
      "Your time investment doesn't create a purchase obligation.",
      "That's your job. It doesn't obligate me.",
      "I appreciate your time, but it doesn't change my decision."
    ]
  },
  
  SOCIAL_PROOF: {
    name: "Social Proof",
    aliases: ["neighbors", "everyone's doing it", "testimonials", "other customers"],
    description: "Referencing others' decisions to influence yours",
    examples: [
      "Your neighbor just signed last week",
      "We've done 40 homes in this neighborhood",
      "Smart homeowners are all choosing this"
    ],
    psychology: "We look to others for guidance, especially in uncertainty. If neighbors bought it, it must be good.",
    counters: [
      "Other people's decisions don't affect mine.",
      "I make my own choices based on my situation.",
      "Good for them. My needs are different."
    ]
  },
  
  EGO_APPEAL: {
    name: "Ego Appeal",
    aliases: ["flattery", "competence appeal", "stroking ego", "smart homeowner"],
    description: "Flattering your intelligence or status to lower defenses",
    examples: [
      "A smart homeowner like you understands...",
      "You're clearly too savvy to fall for cheap options",
      "I can tell you appreciate quality"
    ],
    psychology: "Flattery activates reward centers. We want to live up to the positive image being painted.",
    counters: [
      "I appreciate the compliment, but flattery won't change my decision.",
      "Let's focus on the facts, not my ego.",
      "Smart people take their time with big decisions."
    ]
  },
  
  GOOD_GUY: {
    name: "Good Guy Routine",
    aliases: ["fake alliance", "secret discount", "us vs them", "between us", "don't tell my manager"],
    description: "Pretending to be on your side against their own company",
    examples: [
      "Don't tell my manager, but I'll knock off $500",
      "I'm not supposed to do this, but I like you",
      "Between us, you don't need the premium package"
    ],
    psychology: "Creates false intimacy and trust. We help people who help us.",
    counters: [
      "I understand you have a job to do. My answer is still no.",
      "If this discount is real, it'll be available tomorrow too.",
      "I don't need a secret alliance, just honest information."
    ]
  },
  
  ASSUMPTIVE_CLOSE: {
    name: "Assumptive Close",
    aliases: ["assuming the sale", "presumptive close", "which option", "when can we start"],
    description: "Speaking as if you've already decided to buy",
    examples: [
      "So are we doing the whole house or just the first floor?",
      "Would you prefer the Tuesday or Thursday install?",
      "I'll just need your signature here to get started"
    ],
    psychology: "Puts you in a position where saying no requires explicit rejection, which feels confrontational.",
    counters: [
      "I haven't agreed to anything. Let's be clear about that.",
      "I'm not choosing between options — I'm still deciding whether to buy at all.",
      "Don't assume. I'll tell you when I've made a decision."
    ]
  },
  
  SUNK_COST: {
    name: "Sunk Cost Fallacy",
    aliases: ["invested time", "wasted effort", "come this far", "already spent"],
    description: "Using time or effort already spent as a reason to continue",
    examples: [
      "You've already spent two hours with me",
      "We've come this far, why stop now?",
      "Don't waste the time you've already invested"
    ],
    psychology: "We irrationally value past investments, even when future costs outweigh benefits.",
    counters: [
      "Time spent doesn't obligate me to buy.",
      "Past time is gone. I'm only considering future value.",
      "A bad decision doesn't become good because I spent time on it."
    ]
  },
  
  REFRAMING: {
    name: "Cost Reframing",
    aliases: ["monthly payments", "daily cost", "investment not expense", "per day"],
    description: "Restructuring how costs are presented to seem smaller",
    examples: [
      "It's not $15,000 — it's $127 a month",
      "That's less than your daily coffee",
      "Think of it as an investment, not an expense"
    ],
    psychology: "Small numbers feel more manageable. We don't naturally multiply back to total cost.",
    counters: [
      "The monthly payment doesn't change the total cost.",
      "I evaluate total cost, not monthly fragments.",
      "Let's talk real numbers, not reframed ones."
    ]
  },
  
  TAKEAWAY: {
    name: "Takeaway Close",
    aliases: ["reverse psychology", "maybe not for you", "walking away", "not for everyone"],
    description: "Threatening to remove the offer or suggesting you can't have it",
    examples: [
      "Maybe impact windows aren't for everyone",
      "If you're not ready, I'll give this slot to someone else",
      "I'm starting to think this might not be the right fit"
    ],
    psychology: "Loss aversion kicks in. When something is taken away, we want it more.",
    counters: [
      "You're right, maybe it's not for me. Thanks for your time.",
      "I'm comfortable with that possibility.",
      "If you need to leave, I understand."
    ]
  },
  
  PUPPY_DOG: {
    name: "Puppy Dog Close",
    aliases: ["visualization", "imagine", "picture yourself", "envision"],
    description: "Getting you to emotionally visualize ownership before buying",
    examples: [
      "Imagine how quiet your home will be",
      "Picture yourself during the next hurricane, feeling completely safe",
      "Can you see your family enjoying these windows?"
    ],
    psychology: "Visualization creates emotional attachment. Once we 'own' it mentally, we don't want to lose it.",
    counters: [
      "Imagination doesn't help me make financial decisions.",
      "I'll visualize after I've made an informed choice.",
      "Let's stick to facts, not feelings."
    ]
  }
};

export const TACTIC_CATEGORIES = {
  PRESSURE: ["FALSE_URGENCY", "SCARCITY", "ASSUMPTIVE_CLOSE"],
  EMOTIONAL: ["FEAR_APPEAL", "GUILT_TRIP", "PUPPY_DOG"],
  SOCIAL: ["SOCIAL_PROOF", "EGO_APPEAL", "GOOD_GUY"],
  COGNITIVE: ["SUNK_COST", "REFRAMING", "TAKEAWAY"]
};

export const TACTIC_LIST = Object.entries(TACTICS_LIBRARY).map(([key, value]) => ({
  id: key,
  ...value
}));

export function findTacticByName(input: string): TacticDefinition | null {
  const normalized = input.toLowerCase().trim();
  
  for (const [, tactic] of Object.entries(TACTICS_LIBRARY)) {
    if (tactic.name.toLowerCase() === normalized) return tactic;
    if (tactic.aliases.some(alias => alias.toLowerCase() === normalized)) return tactic;
    if (tactic.aliases.some(alias => normalized.includes(alias.toLowerCase()))) return tactic;
  }
  
  return null;
}

export function getRandomCounter(tacticKey: string): string {
  const tactic = TACTICS_LIBRARY[tacticKey];
  if (!tactic) return "No, thank you.";
  return tactic.counters[Math.floor(Math.random() * tactic.counters.length)];
}
