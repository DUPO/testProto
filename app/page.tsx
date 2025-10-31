'use client';

import { useRouter } from 'next/navigation';
import TShirtCard from '@/components/TShirtCard';
import { sampleDesigns } from '@/lib/sampleDesigns';

export default function HomePage() {
  const router = useRouter();

  const handleCreateDesign = () => {
    router.push('/designer');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold text-gray-800 mb-6">
            🎨 Create Your Dream T-Shirt! 🎨
          </h1>
          <p className="text-2xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Pick your favorite cartoon characters, choose colors & sizes, and bring your imagination to life!
          </p>
          <button
            onClick={handleCreateDesign}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-12 py-6 rounded-full font-bold text-2xl hover:from-purple-700 hover:to-pink-700 transition-all shadow-2xl animate-pulse"
          >
            ✨ Start Designing Now ✨
          </button>
        </div>

        {/* Sample Gallery */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-gray-800 text-center mb-8">
            🌟 Popular Designs 🌟
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12">
            Check out some amazing designs created by kids like you!
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sampleDesigns.map((design) => (
              <TShirtCard key={design.id} design={design} />
            ))}
          </div>
        </div>

        {/* Features Section */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-12 mb-16">
          <h2 className="text-4xl font-bold text-gray-800 text-center mb-12">
            Why You'll Love It! 💝
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-6xl mb-4">🎨</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Easy Design</h3>
              <p className="text-lg text-gray-600">
                Simple and fun to create your perfect T-shirt
              </p>
            </div>
            <div className="text-center">
              <div className="text-6xl mb-4">🚀</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Lots of Choices</h3>
              <p className="text-lg text-gray-600">
                Pick from 9+ amazing cartoon characters
              </p>
            </div>
            <div className="text-center">
              <div className="text-6xl mb-4">🎉</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Share & Show</h3>
              <p className="text-lg text-gray-600">
                Share your creation with friends and family
              </p>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center">
          <button
            onClick={handleCreateDesign}
            className="bg-blue-600 text-white px-16 py-8 rounded-full font-bold text-3xl hover:bg-blue-700 transition-all shadow-2xl"
          >
            🎨 Create Your Own T-Shirt Now! 🎨
          </button>
        </div>
      </div>
    </div>
  );
}
