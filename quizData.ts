
import { Question, PersonaProfile, PersonaType } from '../types';

export const questions: Question[] = [
  {
    id: 1,
    text: "You just landed in a massive new open world. What is your first instinct?",
    options: [
      { text: "Find the strongest enemy nearby and fight.", type: 'AGRESSIVE' },
      { text: "Find a scenic spot and start building a base.", type: 'BUILDER' },
      { text: "Pick a direction and walk until the map ends.", type: 'EXPLORER' },
      { text: "Gather wood, food, and stone immediately.", type: 'SURVIVOR' },
      { text: "Look up the most efficient starting route online.", type: 'COMPETITIVE' }
    ]
  },
  {
    id: 2,
    text: "A boss fight is proving extremely difficult. How do you react?",
    options: [
      { text: "Keep rushing in with different weapons.", type: 'AGRESSIVE' },
      { text: "Try to trap the boss using the environment.", type: 'BUILDER' },
      { text: "Leave and find a secret weapon in another area.", type: 'EXPLORER' },
      { text: "Grind for health potions and defensive gear.", type: 'SURVIVOR' },
      { text: "Analyze frame data and timing to perfection.", type: 'COMPETITIVE' }
    ]
  },
  {
    id: 3,
    text: "What part of gaming brings you the most satisfaction?",
    options: [
      { text: "The feeling of a hard-won victory in combat.", type: 'AGRESSIVE' },
      { text: "Seeing a complex creation finished.", type: 'BUILDER' },
      { text: "Discovering a hidden lore entry or easter egg.", type: 'EXPLORER' },
      { text: "Having a fully stocked and safe inventory.", type: 'SURVIVOR' },
      { text: "Climbing the global leaderboard.", type: 'COMPETITIVE' }
    ]
  },
  {
    id: 4,
    text: "Your teammate makes a massive mistake. What's your move?",
    options: [
      { text: "Ignore them and try to carry the game alone.", type: 'AGRESSIVE' },
      { text: "Suggest a better defensive formation.", type: 'BUILDER' },
      { text: "Use it as a chance to explore a different tactic.", type: 'EXPLORER' },
      { text: "Retreat and preserve your own resources.", type: 'SURVIVOR' },
      { text: "Explain the optimal meta play and keep grinding.", type: 'COMPETITIVE' }
    ]
  },
  {
    id: 5,
    text: "Choose your preferred character class:",
    options: [
      { text: "The High-Damage Berserker", type: 'AGRESSIVE' },
      { text: "The Creative Architect / Engineer", type: 'BUILDER' },
      { text: "The Agile Scout / Nomad", type: 'EXPLORER' },
      { text: "The Resilient Tank / Gatherer", type: 'SURVIVOR' },
      { text: "The High-Skill-Ceiling Carry", type: 'COMPETITIVE' }
    ]
  },
  {
    id: 6,
    text: "How much time do you spend in the 'settings' or 'meta' menus?",
    options: [
      { text: "Very little, I just want to play.", type: 'AGRESSIVE' },
      { text: "Some, mainly for aesthetic customization.", type: 'BUILDER' },
      { text: "Some, searching for secret UI features.", type: 'EXPLORER' },
      { text: "Significant, to manage survival stats.", type: 'SURVIVOR' },
      { text: "Constant optimization for performance.", type: 'COMPETITIVE' }
    ]
  },
  {
    id: 7,
    text: "A new patch releases with a massive nerf to your gear. What now?",
    options: [
      { text: "Force it to work anyway through skill.", type: 'AGRESSIVE' },
      { text: "Redesign my base/strategy to compensate.", type: 'BUILDER' },
      { text: "Try out a completely new weird build.", type: 'EXPLORER' },
      { text: "Hoard different resources just in case.", type: 'SURVIVOR' },
      { text: "Switch to the new top-tier meta immediately.", type: 'COMPETITIVE' }
    ]
  },
  {
    id: 8,
    text: "What is your stance on 'In-Game Lore'?",
    options: [
      { text: "Skip it, let me get back to the action.", type: 'AGRESSIVE' },
      { text: "I like it if it helps with base building.", type: 'BUILDER' },
      { text: "I read every single note and book I find.", type: 'EXPLORER' },
      { text: "Only if it helps me understand the threats.", type: 'SURVIVOR' },
      { text: "I only care about stats and mechanics.", type: 'COMPETITIVE' }
    ]
  }
];

export const personaProfiles: Record<PersonaType, PersonaProfile> = {
  AGRESSIVE: {
    name: "Aggressive Strategist",
    tagline: "Victory through overwhelming force.",
    strengths: ["High reaction speed", "Fearlessness", "Direct leadership"],
    weaknesses: ["Impatience", "Tunnel vision", "Resource waste"],
    bestPlaystyle: "Fast-paced action, Rush tactics, Arena shooters.",
    commonMistakes: ["Overextending without backup", "Ignoring defensive mechanics"],
    improvementTips: ["Practice 'trigger discipline'", "Watch map positioning more often."],
    color: "#ef4444"
  },
  BUILDER: {
    name: "Calm Builder",
    tagline: "Creation is the ultimate goal.",
    strengths: ["Long-term planning", "Creative problem solving", "Patience"],
    weaknesses: ["Slow to react to sudden threats", "Over-attachment to structures"],
    bestPlaystyle: "Sandbox games, City builders, Tower defense.",
    commonMistakes: ["Focusing on aesthetics over functionality", "Ignoring combat mechanics."],
    improvementTips: ["Practice 'modular' building for speed", "Engage in more dynamic events."],
    color: "#22c55e"
  },
  EXPLORER: {
    name: "Explorer Mindset",
    tagline: "The map is never truly finished.",
    strengths: ["Curiosity", "Non-linear thinking", "Pattern recognition"],
    weaknesses: ["Easily distracted", "Lacking finishing drive"],
    bestPlaystyle: "Open-world RPGs, Metroidvanias, Lore-heavy sims.",
    commonMistakes: ["Leaving main quests unfinished", "Wandering into over-leveled areas."],
    improvementTips: ["Set small completion goals", "Balance exploration with progress."],
    color: "#3b82f6"
  },
  SURVIVOR: {
    name: "Survival-Focused",
    tagline: "Stay alive, no matter the cost.",
    strengths: ["Resource management", "Caution", "Adaptability"],
    weaknesses: ["Over-defensive playstyle", "Hesitation to take risks"],
    bestPlaystyle: "Survival horror, Roguelikes, Extraction shooters.",
    commonMistakes: ["Hoarding items you never use", "Missing opportunities due to fear."],
    improvementTips: ["Set 'spend' thresholds for items", "Trust your gear more in combat."],
    color: "#eab308"
  },
  COMPETITIVE: {
    name: "Competitive Grinder",
    tagline: "Optimization is the path to greatness.",
    strengths: ["Consistency", "Technical knowledge", "Mental fortitude"],
    weaknesses: ["Burnout", "Frustration with RNG", "Toxic perfectionism"],
    bestPlaystyle: "Ranked FPS, MOBAs, Speedrunning.",
    commonMistakes: ["Ignoring the 'fun' factor", "Blaming mechanics instead of mistakes."],
    improvementTips: ["Take more meaningful breaks", "Experiment with 'off-meta' for perspective."],
    color: "#a855f7"
  }
};
