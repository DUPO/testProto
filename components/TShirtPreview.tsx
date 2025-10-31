'use client';

import { TShirtColor, CartoonCharacter } from '@/types/tshirt';

interface TShirtPreviewProps {
  color: TShirtColor;
  characters: CartoonCharacter[];
}

export default function TShirtPreview({ color, characters }: TShirtPreviewProps) {
  return (
    <div className="flex flex-col items-center justify-center p-8 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl shadow-xl">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">
        Your Custom T-Shirt
      </h2>
      
      {/* T-Shirt Visual */}
      <div className="relative">
        {/* T-Shirt Shape */}
        <svg
          width="300"
          height="350"
          viewBox="0 0 300 350"
          className="drop-shadow-2xl"
        >
          {/* T-Shirt Body */}
          <path
            d="M50 50 L100 50 L100 30 L120 30 L120 50 L170 50 L170 30 L190 30 L190 50 L250 50 L250 150 C250 200, 250 280, 250 330 L50 330 L50 150 Z"
            fill={color}
            stroke="#333"
            strokeWidth="3"
          />
          
          {/* T-Shirt Sleeves */}
          <ellipse cx="100" cy="100" rx="40" ry="60" fill={color} stroke="#333" strokeWidth="3" />
          <ellipse cx="200" cy="100" rx="40" ry="60" fill={color} stroke="#333" strokeWidth="3" />
          
          {/* Neck Hole */}
          <ellipse cx="150" cy="70" rx="30" ry="20" fill="transparent" stroke="#333" strokeWidth="3" />
        </svg>

        {/* Characters Overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="grid grid-cols-3 gap-2 mt-12">
            {characters.map((character, index) => (
              <div
                key={character.id}
                className="flex items-center justify-center bg-white/90 rounded-full p-2 shadow-lg animate-bounce"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <span className="text-4xl">{character.icon}</span>
              </div>
            ))}
            {characters.length === 0 && (
              <div className="col-span-3 text-center text-gray-400 mt-20">
                Add characters to preview
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Character Names */}
      {characters.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2 justify-center">
          {characters.map((character) => (
            <div
              key={character.id}
              className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-md flex items-center gap-2"
            >
              <span className="text-2xl">{character.icon}</span>
              <span className="font-semibold text-gray-800">{character.name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

