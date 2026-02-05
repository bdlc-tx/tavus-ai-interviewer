import { ArrowRight, Play, Users, Clock, Award, Zap } from 'lucide-react';

interface HeroProps {
  onStartInterview: () => void;
}

export function Hero({ onStartInterview }: HeroProps) {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-accent-50" />

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse animation-delay-2000" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm border border-gray-100 mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-sm font-medium text-gray-700">AI Interview Technology</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-gray-900 tracking-tight mb-6">
            Experience the Future of
            <span className="block mt-2 bg-gradient-to-r from-primary-600 via-accent-500 to-primary-600 bg-clip-text text-transparent">
              Job Interviews
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-xl text-gray-600 mb-10">
            Meet your AI interviewer powered by Tavus conversational video technology.
            Get real-time, human-like interview experience with instant feedback.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button
              onClick={onStartInterview}
              className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-xl shadow-lg shadow-primary-500/30 hover:shadow-xl hover:shadow-primary-500/40 transition-all duration-300 hover:-translate-y-0.5"
            >
              <Play className="w-5 h-5" />
              Start Interview Demo
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <a
              href="https://www.tavus.io/conversational-ai-video"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-4 text-gray-700 font-medium hover:text-primary-600 transition-colors"
            >
              Learn about Tavus
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            <FeatureCard icon={<Users className="w-6 h-6" />} title="Human-Like AI" description="Natural conversations with realistic video avatars" />
            <FeatureCard icon={<Clock className="w-6 h-6" />} title="Real-Time" description="Low-latency responses for seamless interaction" />
            <FeatureCard icon={<Award className="w-6 h-6" />} title="Smart Evaluation" description="AI-powered assessment and detailed feedback" />
            <FeatureCard icon={<Zap className="w-6 h-6" />} title="Instant Setup" description="Start interviewing in seconds, no scheduling needed" />
          </div>
        </div>

        <div className="mt-20 relative">
          <div className="relative mx-auto max-w-4xl">
            <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-500 rounded-2xl blur-2xl opacity-20 transform -rotate-1" />
            <div className="relative bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 border-b border-gray-100">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 text-center">
                  <span className="text-sm text-gray-500">AI Interview Session</span>
                </div>
              </div>
              <div className="aspect-video bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                    <Play className="w-10 h-10 text-white ml-1" />
                  </div>
                  <p className="text-white/80 text-lg">Click "Start Interview Demo" to begin</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 pb-10 text-center">
          <p className="text-sm text-gray-500 mb-4">Powered by</p>
          <a href="https://www.tavus.io" target="_blank" rel="noopener noreferrer" className="text-2xl font-bold text-gray-400 hover:text-primary-600 transition-colors">
            Tavus
          </a>
        </div>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="group p-6 bg-white/80 backdrop-blur-sm rounded-xl border border-gray-100 hover:border-primary-200 hover:shadow-lg transition-all duration-300">
      <div className="w-12 h-12 mb-4 rounded-lg bg-gradient-to-br from-primary-100 to-accent-100 flex items-center justify-center text-primary-600 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}
