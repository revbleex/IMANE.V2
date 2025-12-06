import { GraduationCap } from 'lucide-react';
import { FloatingClouds, FloatingFlowers, FloatingStars, HelloKittyIcon } from './Decorations';

export default function Education() {
  const education = [
    {
      year: '2025 - Present',
      degree: 'Bachelor in Economics',
      institution: 'Université Sidi Mohamed Ben Abdellah',
      location: 'Fès, Morocco',
      description: '3rd year student focusing on economic theory, quantitative analysis, and policy studies'
    },
    {
      year: '2024 - 2025',
      degree: 'Second Year Economics',
      institution: 'Université Sidi Mohamed Ben Abdellah',
      location: 'Fès, Morocco',
      description: 'Studied intermediate microeconomics, macroeconomics, and econometrics'
    },
    {
      year: '2023 - 2024',
      degree: 'First Year Economics',
      institution: 'Université Sidi Mohamed Ben Abdellah',
      location: 'Fès, Morocco',
      description: 'Introduction to economic principles, mathematics for economics, and statistics'
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-pink-100 via-pink-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-15">
        <FloatingClouds />
        <FloatingStars />
        <FloatingFlowers />
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-4xl font-bold text-center mb-12 text-pink-500 flex items-center justify-center gap-3" style={{ fontFamily: 'Quicksand, system-ui, sans-serif' }}>
          <GraduationCap className="w-8 h-8" />
          Education
          <GraduationCap className="w-8 h-8" />
        </h2>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-pink-300 to-pink-200 dark:from-gray-700 dark:to-gray-600 rounded-full hidden md:block"></div>

            {education.map((item, index) => (
              <div key={index} className="relative mb-8 md:ml-12">
                <div className="absolute -left-16 top-6 hidden md:flex items-center justify-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-pink-300 rounded-full flex items-center justify-center shadow-lg border-4 border-white">
                    <HelloKittyIcon className="w-7 h-7" />
                  </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-xl border-4 border-pink-100 dark:border-gray-700 hover:shadow-2xl transition-all hover:scale-[1.02]">
                  <div className="flex items-start gap-4">
                    <div className="md:hidden">
                      <HelloKittyIcon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="inline-block bg-pink-100 px-4 py-1 rounded-full mb-3">
                        <span className="text-pink-600 font-semibold text-sm">{item.year}</span>
                      </div>
                      <h3 className="text-xl font-bold text-pink-600 mb-2" style={{ fontFamily: 'Quicksand, system-ui, sans-serif' }}>
                        {item.degree}
                      </h3>
                      <p className="text-pink-500 font-semibold mb-1">{item.institution}</p>
                      <p className="text-gray-500 dark:text-gray-400 text-sm mb-3">{item.location}</p>
                      <p className="text-gray-600 dark:text-gray-300">{item.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
