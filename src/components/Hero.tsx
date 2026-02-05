import { Users, Clock, Award, Zap } from 'lucide-react';
import { InterviewPicker } from './InterviewPicker';
import { JobRole, Replica } from '../types';

interface HeroProps {
  onSelectInterview: (job: JobRole, replica: Replica) => void;
}

export function Hero({ onSelectInterview }: HeroProps) {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-accent-50" />

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse animation-delay-2000" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm border border-gray-100 mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-sm font-medium text-gray-700">AI Interview Technology</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight mb-6">
            Experience the Future of
            <span className="block mt-2 bg-gradient-to-r from-primary-600 via-accent-500 to-primary-600 bg-clip-text text-transparent">
              Job Interviews
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg text-gray-600 mb-8">
            Choose a position and meet your AI interviewer powered by Tavus conversational video technology.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 max-w-4xl mx-auto mb-16">
          <FeatureCard icon={<Users className="w-5 h-5" />} title="Human-Like AI" description="Realistic video avatars" />
          <FeatureCard icon={<Clock className="w-5 h-5" />} title="Real-Time" description="Low-latency responses" />
          <FeatureCard icon={<Award className="w-5 h-5" />} title="Smart Evaluation" description="AI-powered feedback" />
          <FeatureCard icon={<Zap className="w-5 h-5" />} title="Instant Setup" description="No scheduling needed" />
        </div>

        {/* Interview Picker */}
        <InterviewPicker onSelect={onSelectInterview} />

        {/* Powered by */}
        <div className="mt-16 text-center">
          <p className="text-sm text-gray-500 mb-2">Powered by</p>
          <a href="https://www.tavus.io" target="_blank" rel="noopener noreferrer" className="text-xl font-bold text-gray-400 hover:text-primary-600 transition-colors">
            Tavus
          </a>
        </div>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="p-4 bg-white/80 backdrop-blur-sm rounded-xl border border-gray-100">
      <div className="w-10 h-10 mb-3 rounded-lg bg-gradient-to-br from-primary-100 to-accent-100 flex items-center justify-center text-primary-600">
        {icon}
      </div>
      <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
      <p className="text-xs text-gray-500">{description}</p>
    </div>
  );
}
