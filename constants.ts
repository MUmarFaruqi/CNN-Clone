
import { Category } from './types';

export const CATEGORIES: Category[] = [
  'World',
  'Politics',
  'Business',
  'Tech',
  'Health',
  'Entertainment',
  'Sports'
];

export const MOCK_ARTICLES = [
  {
    id: '1',
    title: 'Global Markets Rally as Inflation Cools in Major Economies',
    summary: 'Investors breathe a sigh of relief as new economic data suggests a soft landing for the global economy.',
    content: 'Full report on how central banks are reacting to the latest consumer price index figures...',
    category: 'Business',
    author: 'Sarah Jenkins',
    publishedAt: '2024-05-20T10:00:00Z',
    imageUrl: 'https://picsum.photos/seed/biz1/800/600'
  },
  {
    id: '2',
    title: 'Revolutionary Clean Energy Breakthrough Reported by International Research Team',
    summary: 'Scientists achieve a significant milestone in fusion energy, potentially unlocking limitless clean power.',
    content: 'The breakthrough, which occurred at a high-tech facility, could reshape the future of power...',
    category: 'Tech',
    author: 'Dr. Michael Chen',
    publishedAt: '2024-05-20T09:15:00Z',
    imageUrl: 'https://picsum.photos/seed/tech1/800/600'
  },
  {
    id: '3',
    title: 'Historic Peace Summit Commences in Neutral Territory',
    summary: 'Diplomats from across the globe gather to discuss de-escalation in the Mediterranean region.',
    content: 'The summit aims to address long-standing grievances and establish a framework for lasting peace...',
    category: 'World',
    author: 'Elena Rodriguez',
    publishedAt: '2024-05-20T08:30:00Z',
    imageUrl: 'https://picsum.photos/seed/world1/800/600'
  },
  {
    id: '4',
    title: 'Championship Finals: Underdog Team Pulls Off Stunning Victory',
    summary: 'In a match for the history books, the outsiders defeated the reigning champions in a nail-biting finish.',
    content: 'The stadium erupted as the final whistle blew, marking one of the greatest upsets in modern sports...',
    category: 'Sports',
    author: 'Tom Baxter',
    publishedAt: '2024-05-20T07:45:00Z',
    imageUrl: 'https://picsum.photos/seed/sports1/800/600'
  }
];
