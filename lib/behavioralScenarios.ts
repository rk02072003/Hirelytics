/**
 * Behavioral assessment scenarios based on 6 key dimensions
 */

export type BehavioralDimension = 
  | 'stress_tolerance'
  | 'ambiguity_tolerance'
  | 'work_pace'
  | 'ownership'
  | 'team_collaboration'
  | 'learning_mindset';

export interface BehavioralScenario {
  id: string;
  dimension: BehavioralDimension;
  scenario: string;
  context: string;
  responseType: 'text' | 'options';
  options?: string[];
}

export const behavioralScenarios: BehavioralScenario[] = [
  // Stress Tolerance Scenarios
  {
    id: 'stress-001',
    dimension: 'stress_tolerance',
    scenario: 'Your team discovers a critical bug one day before release that affects core functionality.',
    context: 'The bug was found during final testing. Stakeholders are expecting the release tomorrow. The team is looking to you for direction.',
    responseType: 'text'
  },
  {
    id: 'stress-002',
    dimension: 'stress_tolerance',
    scenario: 'You have three urgent tasks due today, but a production outage just occurred affecting thousands of users.',
    context: 'Your manager is in meetings all day. The support team is escalating customer complaints. You need to prioritize.',
    responseType: 'text'
  },
  {
    id: 'stress-003',
    dimension: 'stress_tolerance',
    scenario: 'A major client escalates an issue directly to your CEO, and you are assigned to resolve it within 4 hours.',
    context: 'The issue is complex and you have limited information. The client is threatening to cancel their contract.',
    responseType: 'text'
  },

  // Ambiguity Tolerance Scenarios
  {
    id: 'ambiguity-001',
    dimension: 'ambiguity_tolerance',
    scenario: 'You receive a task with the description: "Improve the user experience." No other details are provided.',
    context: 'Your manager is traveling and unreachable. The deadline is in one week. You need to start working.',
    responseType: 'text'
  },
  {
    id: 'ambiguity-002',
    dimension: 'ambiguity_tolerance',
    scenario: 'You join a project mid-way with incomplete documentation and the previous developer has left the company.',
    context: 'The codebase is complex with minimal comments. You need to add a new feature but don\'t understand the architecture.',
    responseType: 'text'
  },
  {
    id: 'ambiguity-003',
    dimension: 'ambiguity_tolerance',
    scenario: 'Your manager gives you vague instructions: "Make it better" without specifying what needs improvement.',
    context: 'This is for an important client demo next week. You have full autonomy but no clear success criteria.',
    responseType: 'text'
  },

  // Work Pace Preference Scenarios
  {
    id: 'workpace-001',
    dimension: 'work_pace',
    scenario: 'Your company switches to 1-week sprint cycles with daily releases and frequent priority changes.',
    context: 'Previously you had 2-week sprints with stable requirements. The new pace requires constant context switching.',
    responseType: 'text'
  },
  {
    id: 'workpace-002',
    dimension: 'work_pace',
    scenario: 'You are offered two roles: a fast-paced startup with rapid feature releases, or an enterprise with structured processes.',
    context: 'The startup offers more learning but higher pressure. The enterprise offers stability but slower innovation.',
    responseType: 'text'
  },
  {
    id: 'workpace-003',
    dimension: 'work_pace',
    scenario: 'Your team adopts continuous deployment where code goes to production multiple times per day.',
    context: 'This requires quick decision-making and less time for thorough testing. Mistakes are visible immediately.',
    responseType: 'text'
  },

  // Ownership & Responsibility Scenarios
  {
    id: 'ownership-001',
    dimension: 'ownership',
    scenario: 'A feature you deployed last week is causing issues in production, but you are on vacation.',
    context: 'The on-call engineer contacts you. The issue is affecting customers but another team member could potentially fix it.',
    responseType: 'text'
  },
  {
    id: 'ownership-002',
    dimension: 'ownership',
    scenario: 'Your teammate misses a critical deadline, putting the entire project at risk.',
    context: 'Your manager is asking for explanations. The teammate had personal issues but didn\'t communicate early.',
    responseType: 'text'
  },
  {
    id: 'ownership-003',
    dimension: 'ownership',
    scenario: 'You notice a potential security vulnerability in the codebase, but it is not in your assigned area.',
    context: 'Fixing it would take time away from your current sprint commitments. No one else has noticed it yet.',
    responseType: 'text'
  },

  // Team Collaboration Scenarios
  {
    id: 'collaboration-001',
    dimension: 'team_collaboration',
    scenario: 'You strongly disagree with a senior engineer\'s technical approach, but they insist on their solution.',
    context: 'You believe their approach will cause performance issues. They have more experience but may not have considered all factors.',
    responseType: 'text'
  },
  {
    id: 'collaboration-002',
    dimension: 'team_collaboration',
    scenario: 'Two team members are in conflict and it is affecting team morale and productivity.',
    context: 'You are not directly involved but the tension is impacting your work. Your manager seems unaware of the situation.',
    responseType: 'text'
  },
  {
    id: 'collaboration-003',
    dimension: 'team_collaboration',
    scenario: 'You are stuck on a complex problem. Asking for help might make you look incompetent.',
    context: 'You have spent 2 days on this issue. The deadline is approaching. Your teammates are busy with their own work.',
    responseType: 'text'
  },

  // Learning & Growth Mindset Scenarios
  {
    id: 'learning-001',
    dimension: 'learning_mindset',
    scenario: 'You receive harsh feedback from your manager about your code quality during a review.',
    context: 'The feedback is public in front of the team. Some points are valid but the delivery was harsh.',
    responseType: 'text'
  },
  {
    id: 'learning-002',
    dimension: 'learning_mindset',
    scenario: 'Your company adopts a new technology stack that you have never used before.',
    context: 'You need to become productive in this stack within 2 weeks. Training resources are limited.',
    responseType: 'text'
  },
  {
    id: 'learning-003',
    dimension: 'learning_mindset',
    scenario: 'You discover a significant skill gap compared to your peers during a technical discussion.',
    context: 'You realize you lack knowledge in a critical area. This might affect your performance review.',
    responseType: 'text'
  }
];

// Get scenarios for assessment (2 per dimension = 12 total, but we'll use 6-8)
export function getAssessmentScenarios(): BehavioralScenario[] {
  const scenariosPerDimension = 1;
  const dimensions: BehavioralDimension[] = [
    'stress_tolerance',
    'ambiguity_tolerance',
    'work_pace',
    'ownership',
    'team_collaboration',
    'learning_mindset'
  ];

  const selected: BehavioralScenario[] = [];
  
  dimensions.forEach(dimension => {
    const dimensionScenarios = behavioralScenarios.filter(s => s.dimension === dimension);
    const randomScenario = dimensionScenarios[Math.floor(Math.random() * dimensionScenarios.length)];
    if (randomScenario) {
      selected.push(randomScenario);
    }
  });

  return selected;
}

// Get scenario by ID
export function getScenarioById(id: string): BehavioralScenario | undefined {
  return behavioralScenarios.find(s => s.id === id);
}
