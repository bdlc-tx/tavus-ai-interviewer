import { useState, useRef, useEffect } from 'react';
import { ArrowRight, Check, Play, Briefcase, User } from 'lucide-react';
import { jobRoles, replicas } from '../data/interviewOptions';
import { JobRole, Replica } from '../types';

interface InterviewPickerProps {
  onSelect: (job: JobRole, replica: Replica) => void;
}

export function InterviewPicker({ onSelect }: InterviewPickerProps) {
  const [selectedJob, setSelectedJob] = useState<JobRole | null>(null);
  const [selectedReplica, setSelectedReplica] = useState<Replica | null>(null);
  const [hoveredReplica, setHoveredReplica] = useState<string | null>(null);
  const videoRefs = useRef<{ [key: string]: HTMLVideoElement | null }>({});

  const handleReplicaHover = (replicaId: string) => {
    setHoveredReplica(replicaId);
    const video = videoRefs.current[replicaId];
    if (video) {
      video.play().catch(() => {});
    }
  };

  const handleReplicaLeave = (replicaId: string) => {
    setHoveredReplica(null);
    const video = videoRefs.current[replicaId];
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  };

  const handleContinue = () => {
    if (selectedJob && selectedReplica) {
      onSelect(selectedJob, selectedReplica);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Job Selection */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
            <Briefcase className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Select a Position</h2>
            <p className="text-sm text-gray-500">Choose the role you want to interview for</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {jobRoles.map((job) => (
            <button
              key={job.id}
              onClick={() => setSelectedJob(job)}
              className={`relative p-5 rounded-xl border-2 text-left transition-all duration-200 ${
                selectedJob?.id === job.id
                  ? 'border-primary-500 bg-primary-50 shadow-lg shadow-primary-500/20'
                  : 'border-gray-100 bg-white hover:border-gray-200 hover:shadow-md'
              }`}
            >
              {selectedJob?.id === job.id && (
                <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-primary-500 flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
              )}
              <div className="text-3xl mb-3">{job.icon}</div>
              <h3 className="font-semibold text-gray-900 mb-1">{job.title}</h3>
              <p className="text-sm text-gray-500">{job.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Replica Selection */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center">
            <User className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Choose Your Interviewer</h2>
            <p className="text-sm text-gray-500">Select who will conduct your interview</p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {replicas.map((replica) => (
            <button
              key={replica.id}
              onClick={() => setSelectedReplica(replica)}
              onMouseEnter={() => handleReplicaHover(replica.id)}
              onMouseLeave={() => handleReplicaLeave(replica.id)}
              className={`relative rounded-xl border-2 overflow-hidden transition-all duration-200 ${
                selectedReplica?.id === replica.id
                  ? 'border-accent-500 shadow-lg shadow-accent-500/20'
                  : 'border-gray-100 hover:border-gray-200 hover:shadow-md'
              }`}
            >
              {selectedReplica?.id === replica.id && (
                <div className="absolute top-3 right-3 z-10 w-6 h-6 rounded-full bg-accent-500 flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
              )}

              {/* Video/Image Container */}
              <div className="aspect-[3/4] bg-gradient-to-br from-gray-100 to-gray-200 relative">
                <video
                  ref={(el) => (videoRefs.current[replica.id] = el)}
                  src={replica.videoUrl}
                  className="absolute inset-0 w-full h-full object-cover"
                  muted
                  loop
                  playsInline
                  preload="metadata"
                />

                {/* Play indicator on hover */}
                {hoveredReplica === replica.id && (
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center">
                      <Play className="w-5 h-5 text-gray-900 ml-0.5" />
                    </div>
                  </div>
                )}

                {/* Fallback gradient if no video */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center -z-10">
                  <span className="text-4xl font-bold text-white/20">{replica.name[0]}</span>
                </div>
              </div>

              {/* Name */}
              <div className={`p-3 text-center ${
                selectedReplica?.id === replica.id ? 'bg-accent-50' : 'bg-white'
              }`}>
                <h3 className="font-semibold text-gray-900">{replica.name}</h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Continue Button */}
      <div className="flex justify-center">
        <button
          onClick={handleContinue}
          disabled={!selectedJob || !selectedReplica}
          className={`inline-flex items-center gap-3 px-8 py-4 rounded-xl font-semibold transition-all duration-300 ${
            selectedJob && selectedReplica
              ? 'bg-gradient-to-r from-primary-600 to-accent-600 text-white shadow-lg shadow-primary-500/30 hover:shadow-xl hover:-translate-y-0.5'
              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
          }`}
        >
          Continue to Interview Setup
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

      {/* Selection Summary */}
      {(selectedJob || selectedReplica) && (
        <div className="mt-8 p-4 bg-gray-50 rounded-xl border border-gray-100">
          <p className="text-sm text-gray-600 text-center">
            {selectedJob && selectedReplica ? (
              <>
                You'll interview for <span className="font-semibold text-gray-900">{selectedJob.title}</span> with{' '}
                <span className="font-semibold text-gray-900">{selectedReplica.name}</span>
              </>
            ) : selectedJob ? (
              <>
                Selected: <span className="font-semibold text-gray-900">{selectedJob.title}</span> — Now choose your interviewer
              </>
            ) : (
              <>
                Selected interviewer: <span className="font-semibold text-gray-900">{selectedReplica?.name}</span> — Now choose a position
              </>
            )}
          </p>
        </div>
      )}
    </div>
  );
}
