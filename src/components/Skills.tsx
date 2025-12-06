import { TrendingUp, PieChart, BarChart3, LineChart, Calculator, Brain, Sparkles } from 'lucide-react';
import { FloatingClouds, FloatingFlowers, Bows, HelloKittyIcon } from './Decorations';

export default function Skills() {
  const skills = [
    { name: 'Microeconomics', icon: TrendingUp, level: 90 },
    { name: 'Macroeconomics', icon: LineChart, level: 85 },
    { name: 'Statistics', icon: PieChart, level: 88 },
    { name: 'Econometrics', icon: BarChart3, level: 82 },
    { name: 'Mathematical Economics', icon: Calculator, level: 86 },
    { name: 'Economic Analysis', icon: Brain, level: 90 }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-white via-pink-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-15">
        <FloatingClouds />
        <FloatingFlowers />
        <Bows />
      </div>
      <div className="absolute top-10 right-10 text-pink-200">
        <Sparkles className="w-16 h-16 fill-current opacity-40" />
      </div>
      <div className="absolute bottom-10 left-10 text-pink-200">
        <HelloKittyIcon className="w-20 h-20 opacity-40" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-4xl font-bold text-center mb-12 text-pink-500 flex items-center justify-center gap-3" style={{ fontFamily: 'Quicksand, system-ui, sans-serif' }}>
          <Sparkles className="w-8 h-8 fill-current" />
          Skills & Expertise
          <Sparkles className="w-8 h-8 fill-current" />
        </h2>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={index}
                className="bg-gradient-to-br from-pink-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-3xl p-6 shadow-lg border-4 border-pink-100 dark:border-gray-700 hover:shadow-2xl transition-all hover:scale-105 hover:border-pink-200"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-pink-300 rounded-2xl flex items-center justify-center shadow-lg">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold text-pink-600 flex-1" style={{ fontFamily: 'Quicksand, system-ui, sans-serif' }}>
                    {skill.name}
                  </h3>
                </div>

                <div className="relative h-3 bg-pink-100 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-pink-400 to-pink-300 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
                <p className="text-right text-pink-500 text-sm font-semibold mt-2">{skill.level}%</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
