'use client';

import { useState } from 'react';
import { TShirtSize, TShirtColor, CartoonCharacter } from '@/types/tshirt';
import { cartoonCharacters } from '@/lib/cartoonCharacters';

interface TShirtDesignerProps {
  onDesignChange?: (design: {
    size: TShirtSize;
    color: TShirtColor;
    characters: CartoonCharacter[];
  }) => void;
}

export default function TShirtDesigner({ onDesignChange }: TShirtDesignerProps) {
  const [size, setSize] = useState<TShirtSize>('M');
  const [color, setColor] = useState<TShirtColor>('#FFFFFF');
  const [selectedCharacters, setSelectedCharacters] = useState<CartoonCharacter[]>([]);

  const handleSizeChange = (newSize: TShirtSize) => {
    setSize(newSize);
    updateDesign(newSize, color, selectedCharacters);
  };

  const handleColorChange = (newColor: TShirtColor) => {
    setColor(newColor);
    updateDesign(size, newColor, selectedCharacters);
  };

  const handleCharacterToggle = (character: CartoonCharacter) => {
    let newCharacters: CartoonCharacter[];
    
    if (selectedCharacters.find((c) => c.id === character.id)) {
      newCharacters = selectedCharacters.filter((c) => c.id !== character.id);
    } else if (selectedCharacters.length < 3) {
      newCharacters = [...selectedCharacters, character];
    } else {
      return;
    }
    
    setSelectedCharacters(newCharacters);
    updateDesign(size, color, newCharacters);
  };

  const updateDesign = (
    newSize: TShirtSize,
    newColor: TShirtColor,
    newCharacters: CartoonCharacter[]
  ) => {
    if (onDesignChange) {
      onDesignChange({
        size: newSize,
        color: newColor,
        characters: newCharacters,
      });
    }
  };

  const sizes: TShirtSize[] = ['XS', 'S', 'M', 'L', 'XL'];
  const colors: { value: TShirtColor; label: string }[] = [
    { value: '#FFFFFF', label: 'White' },
    { value: '#FF6B6B', label: 'Pink' },
    { value: '#4ECDC4', label: 'Teal' },
    { value: '#45B7D1', label: 'Blue' },
    { value: '#F7DC6F', label: 'Yellow' },
    { value: '#BB6BD9', label: 'Purple' },
    { value: '#95E1D3', label: 'Mint' },
    { value: '#F38181', label: 'Coral' },
    { value: '#000000', label: 'Black' },
  ];

  return (
    <div className="space-y-8">
      {/* Size Selection */}
      <div>
        <h3 className="text-2xl font-bold mb-4 text-gray-800">
          Choose Your Size
        </h3>
        <div className="flex flex-wrap gap-3">
          {sizes.map((s) => (
            <button
              key={s}
              onClick={() => handleSizeChange(s)}
              className={`px-6 py-3 rounded-lg font-semibold text-lg transition-all ${
                size === s
                  ? 'bg-blue-600 text-white shadow-lg scale-105'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Color Selection */}
      <div>
        <h3 className="text-2xl font-bold mb-4 text-gray-800">
          Pick Your Favorite Color
        </h3>
        <div className="flex flex-wrap gap-3">
          {colors.map((c) => (
            <button
              key={c.value}
              onClick={() => handleColorChange(c.value)}
              className={`w-16 h-16 rounded-full transition-all ${
                color === c.value
                  ? 'ring-4 ring-blue-600 ring-offset-2 scale-110'
                  : 'hover:scale-105'
              }`}
              style={{ backgroundColor: c.value }}
              aria-label={c.label}
            >
              {color === c.value && (
                <span className="text-2xl">✓</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Character Selection */}
      <div>
        <h3 className="text-2xl font-bold mb-4 text-gray-800">
          Add Your Favorite Characters (Up to 3)
        </h3>
        <p className="text-gray-600 mb-4">
          You've selected {selectedCharacters.length} of 3 characters
        </p>
        <div className="grid grid-cols-3 gap-4">
          {cartoonCharacters.map((character) => {
            const isSelected = selectedCharacters.find((c) => c.id === character.id);
            return (
              <button
                key={character.id}
                onClick={() => handleCharacterToggle(character)}
                className={`p-6 rounded-xl transition-all flex flex-col items-center gap-2 ${
                  isSelected
                    ? 'bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-lg scale-105'
                    : 'bg-gray-100 hover:bg-gray-200'
                }`}
              >
                <span className="text-6xl">{character.icon}</span>
                <span className="text-lg font-bold">{character.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

