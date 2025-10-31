import { TShirtDesign } from '@/types/tshirt';

export const sampleDesigns: TShirtDesign[] = [
  {
    id: '1',
    size: 'M',
    color: '#FF6B6B',
    characters: [
      { id: '1', name: 'Pikachu', emoji: '⚡', icon: '🐭' },
      { id: '2', name: 'Spongebob', emoji: '🧽', icon: '🍍' },
      { id: '3', name: 'Mickey Mouse', emoji: '🐭', icon: '🎩' },
    ],
    createdAt: Date.now() - 86400000,
  },
  {
    id: '2',
    size: 'L',
    color: '#4ECDC4',
    characters: [
      { id: '5', name: 'Elsa', emoji: '❄️', icon: '👑' },
      { id: '8', name: 'Mario', emoji: '🍄', icon: '👨‍🎮' },
      { id: '4', name: 'Buzz Lightyear', emoji: '🚀', icon: '⭐' },
    ],
    createdAt: Date.now() - 172800000,
  },
  {
    id: '3',
    size: 'S',
    color: '#F7DC6F',
    characters: [
      { id: '6', name: 'Batman', emoji: '🦇', icon: '🦇' },
      { id: '7', name: 'Spider-Man', emoji: '🕷️', icon: '🕸️' },
      { id: '9', name: 'Nemo', emoji: '🐠', icon: '🌊' },
    ],
    createdAt: Date.now() - 259200000,
  },
  {
    id: '4',
    size: 'XL',
    color: '#BB6BD9',
    characters: [
      { id: '1', name: 'Pikachu', emoji: '⚡', icon: '🐭' },
      { id: '5', name: 'Elsa', emoji: '❄️', icon: '👑' },
      { id: '8', name: 'Mario', emoji: '🍄', icon: '👨‍🎮' },
    ],
    createdAt: Date.now() - 345600000,
  },
  {
    id: '5',
    size: 'M',
    color: '#45B7D1',
    characters: [
      { id: '2', name: 'Spongebob', emoji: '🧽', icon: '🍍' },
      { id: '3', name: 'Mickey Mouse', emoji: '🐭', icon: '🎩' },
      { id: '4', name: 'Buzz Lightyear', emoji: '🚀', icon: '⭐' },
    ],
    createdAt: Date.now() - 432000000,
  },
  {
    id: '6',
    size: 'L',
    color: '#95E1D3',
    characters: [
      { id: '6', name: 'Batman', emoji: '🦇', icon: '🦇' },
      { id: '9', name: 'Nemo', emoji: '🐠', icon: '🌊' },
      { id: '7', name: 'Spider-Man', emoji: '🕷️', icon: '🕸️' },
    ],
    createdAt: Date.now() - 518400000,
  },
];

