
export interface BibleVerse {
  reference: string;
  text: string;
  book: string;
  chapter: number;
  verse: number;
}

export interface ChristmasFeature {
  id: string;
  title: string;
  description: string;
  icon: string;
  path: string;
}

export type FeatureType = 
  | 'search' 
  | 'christmas-story' 
  | 'prayer-gen' 
  | 'verse-visualizer' 
  | 'parable-explainer' 
  | 'prophecy-tracker'
  | 'theological-chat'
  | 'daily-manna'
  | 'carol-theology'
  | 'biblical-profiles';

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}
