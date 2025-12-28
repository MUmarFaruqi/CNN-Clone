
export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  author: string;
  publishedAt: string;
  imageUrl: string;
  url?: string;
}

export type Category = 'World' | 'Politics' | 'Business' | 'Tech' | 'Health' | 'Entertainment' | 'Sports';

export interface GroundingSource {
  title: string;
  uri: string;
}
