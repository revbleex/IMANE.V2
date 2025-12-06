import { Briefcase, Building2 } from 'lucide-react';
import { FloatingClouds, FloatingFlowers, Bows, HelloKittyIcon } from './Decorations';

export default function Experience() {
  const experiences = [
    {
      title: 'Research Assistant',
      organization: 'Economics Department',
      period: '2023 - Present',
      description: 'Assisting professors with economic research, data collection, and statistical analysis for academic publications',
      skills: ['Data Analysis', 'Research Methods', 'Academic Writing']
    },
    {
      title: 'Economics Study Group Leader',
      organization: 'USMBA Student Association',
      period: '2022 - Present',
      description: 'Leading peer study groups to help fellow students understand complex economic concepts and prepare for examinations',
      skills: ['Leadership', 'Communication', 'Tutoring']
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-white to-pink-50 dark:from-gray-900 dark:to-gray-800 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <FloatingClouds />
        <FloatingFlowers />
        <Bows />
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-4xl font-bold text-center mb-12 text-pink-500 flex items-center justify-center gap-3" style={{ fontFamily: 'Quicksand, system-ui, sans-serif' }}>
          <Briefcase className="w-8 h-8" />
          Experience
          <Briefcase className="w-8 h-8" />
        </h2>

        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-pink-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-3xl p-8 shadow-xl border-4 border-pink-100 dark:border-gray-700 hover:shadow-2xl transition-all relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-pink-200 rounded-full opacity-20 -mr-16 -mt-16"></div>

              <div className="relative z-10">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-pink-300 rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0">
                    <Building2 className="w-8 h-8 text-white" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <h3 className="text-2xl font-bold text-pink-600" style={{ fontFamily: 'Quicksand, system-ui, sans-serif' }}>
                        {exp.title}
                      </h3>
                      <HelloKittyIcon className="w-6 h-6" />
                    </div>

                    <p className="text-pink-500 font-semibold mb-1">{exp.organization}</p>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">{exp.period}</p>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">{exp.description}</p>

                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="bg-white dark:bg-gray-800 px-4 py-2 rounded-full text-pink-600 dark:text-pink-300 text-sm font-semibold shadow-md border-2 border-pink-100 dark:border-gray-700"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
