export interface JobRole {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Replica {
  id: string;
  name: string;
  replicaId: string;
  videoUrl?: string;
}

export interface InterviewConfig {
  candidateName: string;
  position: string;
  company: string;
  interviewType: 'behavioral' | 'technical' | 'cultural' | 'mixed';
  difficulty: 'entry' | 'mid' | 'senior' | 'executive';
  duration: number;
  replicaId: string;
  replicaName: string;
}

export interface ConversationState {
  status: 'idle' | 'connecting' | 'active' | 'ended' | 'error';
  conversationId: string | null;
  conversationUrl: string | null;
  startTime: Date | null;
  endTime: Date | null;
  error: string | null;
}

export interface InterviewFeedback {
  overallScore: number;
  categories: {
    communication: number;
    technicalKnowledge: number;
    problemSolving: number;
    culturalFit: number;
    enthusiasm: number;
  };
  strengths: string[];
  improvements: string[];
  summary: string;
}
