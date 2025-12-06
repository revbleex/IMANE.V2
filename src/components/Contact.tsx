import { Mail, MapPin, Sparkles, Send } from 'lucide-react';
import { FloatingClouds, FloatingFlowers, Bows, FloatingStars, HelloKittyIcon } from './Decorations';

export default function Contact() {
  const email = 'imane.lakssiri@gmail.com';
  const handleEmailClick = () => {
    const subject = encodeURIComponent('Contact from Portfolio');
    const body = encodeURIComponent('Hello Imane,\n\nI would like to get in touch with you.');
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="py-16 bg-gradient-to-br from-pink-200 via-pink-100 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-15">
        <FloatingClouds />
        <FloatingFlowers />
        <FloatingStars />
        <Bows />
      </div>
      <div className="absolute top-0 left-0 w-full h-full opacity-20">
        <HelloKittyIcon className="absolute top-20 left-10 w-14 h-14 text-pink-300 animate-pulse" />
        <Sparkles className="absolute top-40 right-20 w-10 h-10 text-pink-300 fill-current animate-pulse" />
        <HelloKittyIcon className="absolute bottom-20 right-10 w-12 h-12 text-pink-200 animate-pulse" />
        <Sparkles className="absolute bottom-40 left-20 w-12 h-12 text-pink-200 fill-current animate-pulse" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-4xl font-bold text-center mb-4 text-pink-500 flex items-center justify-center gap-3" style={{ fontFamily: 'Quicksand, system-ui, sans-serif' }}>
          <HelloKittyIcon className="w-10 h-10" />
          Let's Connect!
          <HelloKittyIcon className="w-10 h-10" />
        </h2>

        <p className="text-center text-pink-400 mb-12 text-lg">
          Feel free to reach out for collaborations or just a friendly chat!
        </p>

        <div className="max-w-2xl mx-auto">
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-2xl border-4 border-pink-200 dark:border-gray-700 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-pink-200 rounded-full opacity-30"></div>
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-pink-300 rounded-full opacity-30"></div>

            <div className="relative z-10 space-y-6">
              <div className="flex items-center gap-4 bg-pink-50 dark:bg-gray-800 p-6 rounded-2xl border-2 border-pink-100 dark:border-gray-700 hover:shadow-lg transition-all">
                <div className="w-14 h-14 bg-gradient-to-br from-pink-400 to-pink-300 rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0">
                  <Mail className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className="text-pink-600 font-semibold mb-1">Email</p>
                  <p className="text-gray-700 dark:text-gray-300">imane.lakssiri@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-pink-50 dark:bg-gray-800 p-6 rounded-2xl border-2 border-pink-100 dark:border-gray-700 hover:shadow-lg transition-all">
                <div className="w-14 h-14 bg-gradient-to-br from-pink-400 to-pink-300 rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0">
                  <MapPin className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className="text-pink-600 font-semibold mb-1">Location</p>
                  <p className="text-gray-700 dark:text-gray-300">Fès, Morocco</p>
                </div>
              </div>

              <button type="button" onClick={handleEmailClick} className="w-full bg-gradient-to-r from-pink-400 to-pink-300 text-white font-bold py-4 px-8 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-105 flex items-center justify-center gap-3 border-4 border-pink-200">
                <Send className="w-5 h-5" />
                Send Me a Message
                <Sparkles className="w-5 h-5 fill-current" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
