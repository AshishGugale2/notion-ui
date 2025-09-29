export interface NotesItem {
  id: string;
  title: string;
  createdAt: string;
  lastUpdatedOn: string;
  author: string;
  description: string;
  content: string;
  tags: string[];
  color: string;
  status: string;
}

// types/navTypes.ts
export enum NavItem {
  AllNotes = "ALL_NOTES",
  Trash = "TRASH",
  Create = "CREATE",
}

export interface NotesState {
  notes: NotesItem[];
  selectedNote: NotesItem | null;
  selectedIcon: NavItem;
  isLoading: boolean;
  isError: boolean;
}
