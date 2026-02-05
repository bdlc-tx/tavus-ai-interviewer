import { useState } from 'react';
import { User, Building2, Clock, Sparkles, MessageSquare, Code, Heart, Layers } from 'lucide-react';
import { InterviewConfig, JobRole, Replica } from '../types';

interface InterviewSetupProps {
  onStart: (config: InterviewConfig) => void;
  isLoading: boolean;
  selectedJob: JobRole;
  selectedReplica: Replica;
}

const interviewTypes = [
  { id: 'behavioral' as const, label: 'Behavioral', description: 'Past experiences & situations', icon: MessageSquare },
  { id: 'technical' as const, label: 'Technical', description: 'Role-specific knowledge', icon: Code },
  { id: 'cultural' as const, label: 'Cultural Fit', description: 'Values & work style', icon: Heart },
  { id: 'mixed' as const, label: 'Mixed', description: 'Comprehensive assessment', icon: Layers },
];

const difficultyLevels = [
  { id: 'entry' as const, label: 'Entry', color: 'bg-green-500' },
  { id: 'mid' as const, label: 'Mid', color: 'bg-blue-500' },
  { id: 'senior' as const, label: 'Senior', color: 'bg-purple-500' },
  { id: 'executive' as const, label: 'Executive', color: 'bg-orange-500' },
];

const durations = [
  { value: 10, label: '10 min' },
  { value: 20, label: '20 min' },
  { value: 30, label: '30 min' },
];

export function InterviewSetup({ onStart, isLoading, selectedJob, selectedReplica }: InterviewSetupProps) {
  const [config, setConfig] = useState({
    candidateName: '',
    company: '',
    interviewType: 'mixed' as const,
    difficulty: 'mid' as const,
    duration: 20,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStart({
      ...config,
      position: selectedJob.title,
      replicaId: selectedReplica.replicaId,
      replicaName: selectedReplica.name,
    });
  };

  const isValid = config.candidateName.trim() && config.company.trim();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white pt-24 pb-12 px-4">
      <div className="max-w-2xl mx-auto">
        <form onSubmit={handleSubmit}>
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
            {/* Header with selected job and replica */}
            <div className="px-8 py-6 bg-gradient-to-r from-primary-600 to-accent-600">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">Interview Setup</h2>
                  <p className="text-white/80 text-sm">Almost ready to start!</p>
                </div>
              </div>

              {/* Selection Summary */}
              <div className="flex flex-wrap gap-3 mt-4">
                <div className="px-4 py-2 bg-white/20 rounded-lg">
                  <p className="text-white/70 text-xs">Position</p>
                  <p className="text-white font-medium">{selectedJob.title}</p>
                </div>
                <div className="px-4 py-2 bg-white/20 rounded-lg">
                  <p className="text-white/70 text-xs">Interviewer</p>
                  <p className="text-white font-medium">{selectedReplica.name}</p>
                </div>
              </div>
            </div>

            <div className="p-8 space-y-6">
              {/* Candidate Name */}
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

              {/* Company */}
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

              {/* Interview Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Interview Type</label>
                <div className="grid grid-cols-2 gap-3">
                  {interviewTypes.map(type => (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setConfig({ ...config, interviewType: type.id })}
                      className={`p-3 rounded-xl border-2 text-left transition-all ${config.interviewType === type.id ? 'border-primary-500 bg-primary-50' : 'border-gray-100 hover:border-gray-200'}`}
                    >
                      <type.icon className={`w-4 h-4 mb-1 ${config.interviewType === type.id ? 'text-primary-600' : 'text-gray-400'}`} />
                      <div className="font-medium text-gray-900 text-sm">{type.label}</div>
                      <div className="text-xs text-gray-500">{type.description}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Difficulty Level */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Experience Level</label>
                <div className="flex gap-2">
                  {difficultyLevels.map(level => (
                    <button
                      key={level.id}
                      type="button"
                      onClick={() => setConfig({ ...config, difficulty: level.id })}
                      className={`flex-1 py-3 px-3 rounded-xl border-2 transition-all ${config.difficulty === level.id ? 'border-primary-500 bg-primary-50' : 'border-gray-100 hover:border-gray-200'}`}
                    >
                      <div className={`w-2 h-2 rounded-full ${level.color} mx-auto mb-1`} />
                      <div className="text-sm font-medium text-gray-900">{level.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Duration */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  <Clock className="w-4 h-4 inline mr-2" />Duration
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
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Submit */}
            <div className="px-8 py-6 bg-gray-50 border-t border-gray-100">
              <button
                type="submit"
                disabled={!isValid || isLoading}
                className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-600 to-accent-600 text-white font-semibold rounded-xl hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Connecting to {selectedReplica.name}...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Start Interview with {selectedReplica.name}
                  </>
                )}
              </button>
            </div>
          </div>
        </form>

        {/* Tips */}
        <div className="mt-8 p-6 bg-white/50 rounded-xl border border-gray-100">
          <h3 className="font-medium text-gray-900 mb-3">Interview Tips</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start gap-2"><span className="text-primary-500">•</span>Find a quiet, well-lit space</li>
            <li className="flex items-start gap-2"><span className="text-primary-500">•</span>Test your camera and microphone</li>
            <li className="flex items-start gap-2"><span className="text-primary-500">•</span>Speak clearly and take your time</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
