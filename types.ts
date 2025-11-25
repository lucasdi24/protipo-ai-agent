export interface Feedback {
  helpful?: boolean | null; // Changed from rating number to helpful boolean
  comment: string;
  submitted: boolean;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  feedback?: Feedback;
}

export enum ScenarioType {
  SYMPTOMS = 'SYMPTOMS',
  INFO = 'INFO',
  RISK = 'RISK'
}

export enum ChannelType {
  WEB = 'WEB',
  IG_DM = 'IG_DM',
  IG_COMMENT = 'IG_COMMENT'
}

export interface Scenario {
  id: ScenarioType;
  label: string;
  description: string;
  prompt: string;
  channel: ChannelType;
}