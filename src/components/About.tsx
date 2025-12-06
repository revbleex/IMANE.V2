import { GraduationCap, BookOpen, TrendingUp } from 'lucide-react';
import { FloatingClouds, FloatingFlowers, HelloKittyIcon } from './Decorations';

export default function About() {
  return (
    <section className="py-16 bg-gradient-to-br from-white to-pink-50 dark:from-gray-900 dark:to-gray-800 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <FloatingClouds />
        <FloatingFlowers />
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-4xl font-bold text-center mb-12 text-pink-500 flex items-center justify-center gap-3" style={{ fontFamily: 'Quicksand, system-ui, sans-serif' }}>
          <HelloKittyIcon className="w-10 h-10 drop-shadow-lg" />
          About Me
          <HelloKittyIcon className="w-10 h-10 drop-shadow-lg" />
        </h2>
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-pink-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-3xl p-8 shadow-xl border-4 border-pink-100 dark:border-gray-700 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-pink-200 rounded-full opacity-20 -mr-16 -mt-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-pink-300 rounded-full opacity-20 -ml-12 -mb-12"></div>

            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="w-6 h-6 text-pink-500" />
                <h3 className="text-2xl font-bold text-pink-600" style={{ fontFamily: 'Quicksand, system-ui, sans-serif' }}>
                  Hello! I'm Imane
                </h3>
              </div>

              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6 text-lg">
                I'm a passionate 3rd-year Economics student at <span className="font-semibold text-pink-600">Université Sidi Mohamed Ben Abdellah</span> in Fès, Morocco.
                I love exploring economic theories, analyzing data, and understanding how economies work to make the world a better place!
              </p>

              <div className="grid md:grid-cols-2 gap-4 mt-6">
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border-2 border-pink-100 dark:border-gray-700 hover:shadow-xl transition-all hover:scale-105">
                  <BookOpen className="w-10 h-10 text-pink-400 mb-3" />
                  <h4 className="font-bold text-pink-600 mb-2">Academic Focus</h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">Specializing in economic analysis, policy research, and quantitative methods</p>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border-2 border-pink-100 dark:border-gray-700 hover:shadow-xl transition-all hover:scale-105">
                  <TrendingUp className="w-10 h-10 text-pink-400 mb-3" />
                  <h4 className="font-bold text-pink-600 mb-2">Future Goals</h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">Aspiring to contribute to economic development and policy-making</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
