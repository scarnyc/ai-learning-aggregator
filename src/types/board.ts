export interface Board {
  id: string;
  name: string;
  description?: string;
  coverImage: string;
  itemCount: number;
  isPrivate: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface BoardPreview {
  id: string;
  name: string;
  coverImage: string;
  itemCount: number;
}

export interface SavedItem {
  id: string;
  contentId: string;
  boardId: string;
  savedAt: Date;
  notes?: string;
}
