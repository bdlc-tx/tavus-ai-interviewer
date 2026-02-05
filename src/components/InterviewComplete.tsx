import { useState } from 'react';
import { CheckCircle, Clock, Star, TrendingUp, MessageSquare, Target, Award, ArrowRight, RefreshCw } from 'lucide-react';
import { InterviewConfig, InterviewFeedback } from '../types';

interface InterviewCompleteProps {
  config: InterviewConfig;
  duration: number;
  onStartNew: () => void;
  onGoHome: () => void;
}

function generateMockFeedback(config: InterviewConfig): InterviewFeedback {
  return {
    overallScore: 78,
    categories: {
      communication: 82,
      technicalKnowledge: 75,
      problemSolving: 80,
      culturalFit: 85,
      enthusiasm: 70,
    },
    strengths: [
      'Clear and articulate communication style',
      'Strong examples from past experience',
      'Good understanding of the role requirements',
      'Positive attitude and professional demeanor',
    ],
    improvements: [
      'Provide more specific metrics and outcomes in examples',
      'Ask more questions about the team and company culture',
      'Show more enthusiasm when discussing challenging problems',
    ],
    summary: `Great interview performance for the ${config.position} position at ${config.company}. ${config.candidateName} demonstrated strong communication skills and relevant experience.`,
  };
}

export function InterviewComplete({ config, duration, onStartNew, onGoHome }: InterviewCompleteProps) {
  const [showDetails, setShowDetails] = useState(false);
  const feedback = generateMockFeedback(config);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-500';
    if (score >= 60) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getScoreGradient = (score: number) => {
    if (score >= 80) return 'from-green-500 to-emerald-500';
    if (score >= 60) return 'from-yellow-500 to-orange-500';
    return 'from-red-500 to-pink-500';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white pt-24 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="relative inline-flex items-center justify-center w-20 h-20 mb-6">
            <div className="absolute inset-0 bg-green-500/20 rounded-full animate-ping" />
            <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Interview Complete!</h1>
          <p className="text-gray-600">Great job, {config.candidateName}! Here's your performance summary.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center">
                <Clock className="w-5 h-5 text-primary-600" />
              </div>
              <span className="text-sm text-gray-500">Duration</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{formatDuration(duration)}</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-accent-100 flex items-center justify-center">
                <Target className="w-5 h-5 text-accent-600" />
              </div>
              <span className="text-sm text-gray-500">Position</span>
            </div>
            <p className="text-2xl font-bold text-gray-900 truncate">{config.position}</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                <Award className="w-5 h-5 text-green-600" />
              </div>
              <span className="text-sm text-gray-500">Overall Score</span>
            </div>
            <p className={`text-2xl font-bold ${getScoreColor(feedback.overallScore)}`}>{feedback.overallScore}/100</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden mb-8">
          <div className={`px-8 py-8 bg-gradient-to-r ${getScoreGradient(feedback.overallScore)}`}>
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">Performance Score</h2>
                <p className="text-white/80">Based on AI analysis of your interview</p>
              </div>
              <div className="text-right">
                <div className="text-5xl font-bold text-white">{feedback.overallScore}</div>
                <div className="text-white/80">out of 100</div>
              </div>
            </div>
          </div>

          <div className="p-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary-600" />Category Breakdown
            </h3>
            <div className="space-y-4">
              {Object.entries(feedback.categories).map(([key, value]) => (
                <div key={key}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                    <span className={`text-sm font-bold ${getScoreColor(value)}`}>{value}%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full bg-gradient-to-r ${getScoreGradient(value)} transition-all duration-1000`} style={{ width: `${value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-gray-100">
            <button onClick={() => setShowDetails(!showDetails)} className="w-full px-8 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
              <span className="font-medium text-gray-900">Detailed Feedback</span>
              <ArrowRight className={`w-5 h-5 text-gray-400 transition-transform ${showDetails ? 'rotate-90' : ''}`} />
            </button>

            {showDetails && (
              <div className="px-8 pb-8 space-y-6">
                <div>
                  <h4 className="flex items-center gap-2 text-sm font-semibold text-gray-900 mb-2">
                    <MessageSquare className="w-4 h-4 text-primary-600" />Summary
                  </h4>
                  <p className="text-gray-600 bg-gray-50 rounded-lg p-4">{feedback.summary}</p>
                </div>
                <div>
                  <h4 className="flex items-center gap-2 text-sm font-semibold text-gray-900 mb-2">
                    <Star className="w-4 h-4 text-green-500" />Strengths
                  </h4>
                  <ul className="space-y-2">
                    {feedback.strengths.map((strength, i) => (
                      <li key={i} className="flex items-start gap-2 text-gray-600 bg-green-50 rounded-lg p-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />{strength}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="flex items-center gap-2 text-sm font-semibold text-gray-900 mb-2">
                    <TrendingUp className="w-4 h-4 text-yellow-500" />Areas for Improvement
                  </h4>
                  <ul className="space-y-2">
                    {feedback.improvements.map((improvement, i) => (
                      <li key={i} className="flex items-start gap-2 text-gray-600 bg-yellow-50 rounded-lg p-3">
                        <div className="w-5 h-5 rounded-full bg-yellow-400 flex-shrink-0 mt-0.5 flex items-center justify-center text-xs font-bold text-yellow-900">{i + 1}</div>
                        {improvement}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button onClick={onStartNew} className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all">
            <RefreshCw className="w-5 h-5" />Practice Again
          </button>
          <button onClick={onGoHome} className="inline-flex items-center gap-2 px-6 py-3 bg-white text-gray-700 font-medium rounded-xl border border-gray-200 hover:bg-gray-50 transition-all">
            Back to Home
          </button>
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-gray-400">
            Interview powered by <a href="https://www.tavus.io" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">Tavus</a> conversational video AI
          </p>
        </div>
      </div>
    </div>
  );
}
