import { useState } from 'react';
import { User, Briefcase, Building2, Clock, ChevronRight, Sparkles, MessageSquare, Code, Heart, Layers } from 'lucide-react';
import { InterviewConfig } from '../types';

interface InterviewSetupProps {
  onStart: (config: InterviewConfig) => void;
  isLoading: boolean;
}

const interviewTypes = [
  { id: 'behavioral' as const, label: 'Behavioral', description: 'Past experiences & situations', icon: MessageSquare },
  { id: 'technical' as const, label: 'Technical', description: 'Role-specific knowledge', icon: Code },
  { id: 'cultural' as const, label: 'Cultural Fit', description: 'Values & work style', icon: Heart },
  { id: 'mixed' as const, label: 'Mixed', description: 'Comprehensive assessment', icon: Layers },
];

const difficultyLevels = [
  { id: 'entry' as const, label: 'Entry Level', color: 'bg-green-500' },
  { id: 'mid' as const, label: 'Mid Level', color: 'bg-blue-500' },
  { id: 'senior' as const, label: 'Senior Level', color: 'bg-purple-500' },
  { id: 'executive' as const, label: 'Executive', color: 'bg-orange-500' },
];

const durations = [
  { value: 10, label: '10 min', description: 'Quick intro' },
  { value: 20, label: '20 min', description: 'Standard' },
  { value: 30, label: '30 min', description: 'In-depth' },
  { value: 45, label: '45 min', description: 'Comprehensive' },
];

export function InterviewSetup({ onStart, isLoading }: InterviewSetupProps) {
  const [config, setConfig] = useState<InterviewConfig>({
    candidateName: '',
    position: '',
    company: '',
    interviewType: 'mixed',
    difficulty: 'mid',
    duration: 20,
  });
  const [step, setStep] = useState(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStart(config);
  };

  const isStep1Valid = config.candidateName.trim() && config.position.trim() && config.company.trim();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white pt-24 pb-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center justify-center gap-4">
            <StepIndicator step={1} currentStep={step} label="Details" />
            <div className="w-12 h-0.5 bg-gray-200">
              <div className={`h-full bg-primary-500 transition-all duration-300 ${step > 1 ? 'w-full' : 'w-0'}`} />
            </div>
            <StepIndicator step={2} currentStep={step} label="Settings" />
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="px-8 py-6 bg-gradient-to-r from-primary-600 to-accent-600">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">Configure Your Interview</h2>
                  <p className="text-white/80 text-sm">{step === 1 ? 'Enter your details' : 'Customize the experience'}</p>
                </div>
              </div>
            </div>

            <div className="p-8">
              {step === 1 ? (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        value={config.candidateName}
                        onChange={e => setConfig({ ...config, candidateName: e.target.value })}
                        placeholder="Enter your full name"
                        className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Position Applying For</label>
                    <div className="relative">
                      <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        value={config.position}
                        onChange={e => setConfig({ ...config, position: e.target.value })}
                        placeholder="e.g., Software Engineer, Product Manager"
                        className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Company Name</label>
                    <div className="relative">
                      <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        value={config.company}
                        onChange={e => setConfig({ ...config, company: e.target.value })}
                        placeholder="e.g., Acme Corp, TechStartup Inc"
                        className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-8">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">Interview Type</label>
                    <div className="grid grid-cols-2 gap-3">
                      {interviewTypes.map(type => (
                        <button
                          key={type.id}
                          type="button"
                          onClick={() => setConfig({ ...config, interviewType: type.id })}
                          className={`p-4 rounded-xl border-2 text-left transition-all ${config.interviewType === type.id ? 'border-primary-500 bg-primary-50' : 'border-gray-100 hover:border-gray-200'}`}
                        >
                          <type.icon className={`w-5 h-5 mb-2 ${config.interviewType === type.id ? 'text-primary-600' : 'text-gray-400'}`} />
                          <div className="font-medium text-gray-900">{type.label}</div>
                          <div className="text-xs text-gray-500">{type.description}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">Experience Level</label>
                    <div className="flex gap-2">
                      {difficultyLevels.map(level => (
                        <button
                          key={level.id}
                          type="button"
                          onClick={() => setConfig({ ...config, difficulty: level.id })}
                          className={`flex-1 py-3 px-4 rounded-xl border-2 transition-all ${config.difficulty === level.id ? 'border-primary-500 bg-primary-50' : 'border-gray-100 hover:border-gray-200'}`}
                        >
                          <div className={`w-2 h-2 rounded-full ${level.color} mx-auto mb-2`} />
                          <div className="text-sm font-medium text-gray-900">{level.label}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      <Clock className="w-4 h-4 inline mr-2" />Interview Duration
                    </label>
                    <div className="flex gap-2">
                      {durations.map(d => (
                        <button
                          key={d.value}
                          type="button"
                          onClick={() => setConfig({ ...config, duration: d.value })}
                          className={`flex-1 py-3 px-4 rounded-xl border-2 transition-all ${config.duration === d.value ? 'border-primary-500 bg-primary-50' : 'border-gray-100 hover:border-gray-200'}`}
                        >
                          <div className="text-lg font-bold text-gray-900">{d.label}</div>
                          <div className="text-xs text-gray-500">{d.description}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="px-8 py-6 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
              {step > 1 ? (
                <button type="button" onClick={() => setStep(1)} className="px-6 py-2.5 text-gray-600 font-medium hover:text-gray-900 transition-colors">Back</button>
              ) : (
                <div />
              )}
              {step === 1 ? (
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  disabled={!isStep1Valid}
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary-600 text-white font-medium rounded-xl hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  Continue
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isLoading}
                  className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-primary-600 to-accent-600 text-white font-semibold rounded-xl hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Connecting...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      Start Interview
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </form>

        <div className="mt-8 p-6 bg-white/50 rounded-xl border border-gray-100">
          <h3 className="font-medium text-gray-900 mb-3">Interview Tips</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start gap-2"><span className="text-primary-500">•</span>Find a quiet, well-lit space for best video quality</li>
            <li className="flex items-start gap-2"><span className="text-primary-500">•</span>Test your camera and microphone before starting</li>
            <li className="flex items-start gap-2"><span className="text-primary-500">•</span>Speak clearly and take your time with responses</li>
            <li className="flex items-start gap-2"><span className="text-primary-500">•</span>Treat this like a real interview for the best experience</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function StepIndicator({ step, currentStep, label }: { step: number; currentStep: number; label: string }) {
  const isActive = currentStep >= step;
  return (
    <div className="flex flex-col items-center gap-2">
      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${isActive ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-400'}`}>
        {step}
      </div>
      <span className={`text-sm ${isActive ? 'text-gray-900' : 'text-gray-400'}`}>{label}</span>
    </div>
  );
}
