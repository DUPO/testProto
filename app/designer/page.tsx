'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import TShirtDesigner from '@/components/TShirtDesigner';
import TShirtPreview from '@/components/TShirtPreview';
import { TShirtSize, TShirtColor, CartoonCharacter } from '@/types/tshirt';

export default function DesignerPage() {
  const router = useRouter();
  const [design, setDesign] = useState<{
    size: TShirtSize;
    color: TShirtColor;
    characters: CartoonCharacter[];
  }>({
    size: 'M',
    color: '#FFFFFF',
    characters: [],
  });

  const handleDesignChange = (newDesign: {
    size: TShirtSize;
    color: TShirtColor;
    characters: CartoonCharacter[];
  }) => {
    setDesign(newDesign);
  };

  const handleShare = () => {
    const shareData = {
      title: 'Check out my custom T-shirt!',
      text: `I created an awesome T-shirt with ${design.characters.length} characters: ${design.characters.map(c => c.name).join(', ')}`,
      url: typeof window !== 'undefined' ? window.location.href : '',
    };

    if (navigator.share) {
      navigator.share(shareData).catch(() => {});
    } else {
      navigator.clipboard.writeText(shareData.url);
      alert('Link copied to clipboard!');
    }
  };

  const handleBuy = () => {
    alert('🎉 Thank you for your purchase! You are awesome! 🎉');
  };

  const canBuy = design.characters.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            🎨 Design Your Dream T-Shirt! 🎨
          </h1>
          <p className="text-xl text-gray-600">
            Pick your favorite characters and create something amazing!
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Designer Section */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8">
            <TShirtDesigner onDesignChange={handleDesignChange} />
          </div>

          {/* Preview Section */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8">
            <TShirtPreview color={design.color} characters={design.characters} />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
          <button
            onClick={() => router.push('/')}
            className="px-8 py-4 bg-gray-500 text-white rounded-xl font-bold text-lg hover:bg-gray-600 transition-all shadow-lg"
          >
            ← Back to Gallery
          </button>

          <button
            onClick={handleShare}
            className="px-8 py-4 bg-green-500 text-white rounded-xl font-bold text-lg hover:bg-green-600 transition-all shadow-lg flex items-center justify-center gap-2"
          >
            💬 Share with Friends
          </button>

          <button
            onClick={handleBuy}
            disabled={!canBuy}
            className={`px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg flex items-center justify-center gap-2 ${
              canBuy
                ? 'bg-blue-600 text-white hover:bg-blue-700 animate-pulse'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {canBuy ? '✨ Buy My T-Shirt!' : 'Add characters to buy'}
          </button>
        </div>
      </div>
    </div>
  );
}

