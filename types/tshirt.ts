export type TShirtSize = 'XS' | 'S' | 'M' | 'L' | 'XL';

export type TShirtColor =
  | '#FF6B6B'
  | '#4ECDC4'
  | '#45B7D1'
  | '#F7DC6F'
  | '#BB6BD9'
  | '#95E1D3'
  | '#F38181'
  | '#FFFFFF'
  | '#000000';

export interface CartoonCharacter {
  id: string;
  name: string;
  emoji: string;
  icon: string;
}

export interface TShirtDesign {
  id: string;
  size: TShirtSize;
  color: TShirtColor;
  characters: CartoonCharacter[];
  createdAt: number;
}

