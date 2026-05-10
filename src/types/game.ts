export type AppName =
  | 'home'
  | 'messages'
  | 'gallery'
  | 'calls'
  | 'notes'
  | 'contacts'
  | 'files'
  | 'mail'
  | 'social'
  | 'settings';

export type Character = {
  id: string;
  name: string;
  role: string;
  initials: string;
};

export type Clue = {
  id: string;
  title: string;
  description: string;
  source: AppName;
  weight: 'suspect' | 'context' | 'exonerating';
};

export type Message = {
  id: string;
  from: string;
  body: string;
  time: string;
  deleted?: boolean;
  clueId?: string;
};

export type MessageThread = {
  id: string;
  contactId: string;
  preview: string;
  unread?: number;
  messages: Message[];
  clueId?: string;
};

export type GalleryItem = {
  id: string;
  title: string;
  description: string;
  time: string;
  location: string;
  visual: 'restaurant' | 'receipt' | 'facade' | 'metadata';
  clueId?: string;
};

export type CallItem = {
  id: string;
  contactId: string;
  type: 'missed' | 'incoming' | 'outgoing';
  time: string;
  duration: string;
  clueId?: string;
};

export type NoteItem = {
  id: string;
  title: string;
  content: string;
  updatedAt: string;
  clueId?: string;
};

export type FileItem = {
  id: string;
  name: string;
  kind: 'receipt' | 'pdf' | 'folder' | 'image';
  content: string;
  locked?: boolean;
  unlockCode?: string;
  clueId?: string;
};

export type EmailItem = {
  id: string;
  from: string;
  subject: string;
  body: string;
  time: string;
  clueId?: string;
};

export type SocialPost = {
  id: string;
  author: string;
  handle: string;
  body: string;
  time: string;
  imageTone: 'jewelry' | 'dinner' | 'street';
  clueId?: string;
};

export type ClientMessage = {
  id: string;
  from: 'client' | 'player';
  body: string;
  hintApp?: Exclude<AppName, 'home'>;
};

export type CaseConclusion = {
  id: 'betrayal' | 'lie-no-betrayal' | 'proposal';
  title: string;
  resultTitle: string;
  resultBody: string;
  correct: boolean;
};

export type Case = {
  id: string;
  title: string;
  premise: string;
  fictionNotice: string;
  client: Character;
  target: Character;
  clientBriefing: ClientMessage[];
  characters: Character[];
  clues: Clue[];
  messages: MessageThread[];
  gallery: GalleryItem[];
  calls: CallItem[];
  notes: NoteItem[];
  files: FileItem[];
  emails: EmailItem[];
  socialPosts: SocialPost[];
  conclusions: CaseConclusion[];
};

export type GameState = {
  activeApp: AppName;
  discoveredClueIds: string[];
  unlockedFileIds: string[];
  selectedConclusionId?: CaseConclusion['id'];
  finished: boolean;
};
