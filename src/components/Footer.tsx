import { FloatingClouds, Bows, FloatingStars, HelloKittyIcon } from './Decorations';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-pink-500 via-pink-400 to-pink-300 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-8 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <FloatingClouds />
        <Bows />
        <FloatingStars />
      </div>
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-4 left-10 w-20 h-20 bg-white dark:bg-gray-700 rounded-full"></div>
        <div className="absolute bottom-4 right-10 w-16 h-16 bg-white dark:bg-gray-700 rounded-full"></div>
        <div className="absolute top-1/2 left-1/3 w-12 h-12 bg-white dark:bg-gray-700 rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="flex items-center justify-center gap-2 mb-4">
          <HelloKittyIcon className="w-8 h-8" />
          <p className="text-white font-semibold text-lg" style={{ fontFamily: 'Quicksand, system-ui, sans-serif' }}>
            Imane Laksiri
          </p>
          <HelloKittyIcon className="w-8 h-8" />
        </div>

        <p className="text-pink-100 mb-2">
          Economics Student • USMBA Fès
        </p>

        <p className="text-white text-sm">
          © 2024 Made with love and economics
        </p>
      </div>
    </footer>
  );
}
