import { FileText, TrendingUp, Globe } from 'lucide-react';
import { FloatingClouds, FloatingFlowers, FloatingStars, HelloKittyIcon } from './Decorations';

export default function Projects() {
  const projects = [
    {
      title: 'Inflation Analysis in Morocco',
      description: 'Comprehensive study on inflation trends and their impact on consumer purchasing power in Morocco',
      category: 'Macroeconomic Research',
      icon: TrendingUp
    },
    {
      title: 'Market Structure Study',
      description: 'Analysis of market competition and firm behavior in local industries',
      category: 'Microeconomic Analysis',
      icon: Globe
    },
    {
      title: 'Econometric Modeling Project',
      description: 'Statistical modeling of economic relationships using regression analysis and time series data',
      category: 'Quantitative Research',
      icon: FileText
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-pink-100 via-white to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-12">
        <FloatingClouds />
        <FloatingFlowers />
        <FloatingStars />
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-4xl font-bold text-center mb-12 text-pink-500 flex items-center justify-center gap-3" style={{ fontFamily: 'Quicksand, system-ui, sans-serif' }}>
          <HelloKittyIcon className="w-10 h-10" />
          Projects & Research
          <HelloKittyIcon className="w-10 h-10" />
        </h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-xl border-4 border-pink-100 dark:border-gray-700 hover:shadow-2xl transition-all hover:scale-105 hover:border-pink-200"
              >
                <div className="bg-gradient-to-br from-pink-400 to-pink-300 p-6 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-white opacity-10 rounded-full -mr-12 -mt-12"></div>
                  <div className="relative z-10">
                    <Icon className="w-12 h-12 text-white mb-3" />
                    <h3 className="text-xl font-bold text-white" style={{ fontFamily: 'Quicksand, system-ui, sans-serif' }}>
                      {project.title}
                    </h3>
                  </div>
                </div>

                <div className="p-6">
                  <div className="inline-block bg-pink-100 dark:bg-gray-700 px-3 py-1 rounded-full mb-3">
                    <span className="text-pink-600 dark:text-pink-300 font-semibold text-xs">{project.category}</span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
