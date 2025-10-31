'use client';

import { useRouter } from 'next/navigation';
import { TShirtDesign } from '@/types/tshirt';

interface TShirtCardProps {
  design: TShirtDesign;
}

export default function TShirtCard({ design }: TShirtCardProps) {
  const router = useRouter();

  const handleCreateSimilar = () => {
    router.push('/designer');
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all hover:scale-105">
      {/* T-Shirt Visual */}
      <div className="relative h-64 bg-gradient-to-br from-blue-50 to-purple-50 p-8 flex items-center justify-center">
        <svg
          width="200"
          height="240"
          viewBox="0 0 300 350"
          className="drop-shadow-lg"
        >
          <path
            d="M50 50 L100 50 L100 30 L120 30 L120 50 L170 50 L170 30 L190 30 L190 50 L250 50 L250 150 C250 200, 250 280, 250 330 L50 330 L50 150 Z"
            fill={design.color}
            stroke="#333"
            strokeWidth="2"
          />
          <ellipse cx="100" cy="100" rx="40" ry="60" fill={design.color} stroke="#333" strokeWidth="2" />
          <ellipse cx="200" cy="100" rx="40" ry="60" fill={design.color} stroke="#333" strokeWidth="2" />
          <ellipse cx="150" cy="70" rx="30" ry="20" fill="transparent" stroke="#333" strokeWidth="2" />
        </svg>

        {/* Characters Overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="grid grid-cols-3 gap-2 mt-8">
            {design.characters.map((character) => (
              <div
                key={character.id}
                className="flex items-center justify-center bg-white/90 rounded-full p-2 shadow-md"
              >
                <span className="text-2xl">{character.icon}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Card Info */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-2xl font-bold text-gray-800">Size {design.size}</span>
          <span className="text-lg text-gray-600">{design.characters.length} Characters</span>
        </div>

        {/* Character List */}
        <div className="flex flex-wrap gap-2 mb-4">
          {design.characters.map((character) => (
            <div
              key={character.id}
              className="bg-gray-100 px-3 py-1 rounded-full flex items-center gap-2"
            >
              <span>{character.icon}</span>
              <span className="text-sm font-semibold text-gray-700">
                {character.name}
              </span>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <button
          onClick={handleCreateSimilar}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-blue-700 transition-all"
        >
          Create Similar Design
        </button>
      </div>
    </div>
  );
}

