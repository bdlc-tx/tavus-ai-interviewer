import { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InterviewSetup } from './components/InterviewSetup';
import { VideoRoom } from './components/VideoRoom';
import { InterviewComplete } from './components/InterviewComplete';
import { useConversation } from './hooks/useConversation';
import { InterviewConfig } from './types';

type AppView = 'home' | 'setup' | 'interview' | 'complete';

function App() {
  const [view, setView] = useState<AppView>('home');
  const [config, setConfig] = useState<InterviewConfig | null>(null);
  const [finalDuration, setFinalDuration] = useState(0);

  const { state: conversationState, startConversation, stopConversation, resetConversation, getDuration } = useConversation();

  const handleStartSetup = useCallback(() => setView('setup'), []);

  const handleStartInterview = useCallback(async (interviewConfig: InterviewConfig) => {
    setConfig(interviewConfig);
    try {
      await startConversation(interviewConfig);
      setView('interview');
    } catch (error) {
      console.error('Failed to start interview:', error);
    }
  }, [startConversation]);

  const handleEndInterview = useCallback(async () => {
    setFinalDuration(getDuration());
    await stopConversation();
    setView('complete');
  }, [stopConversation, getDuration]);

  const handleStartNew = useCallback(() => {
    resetConversation();
    setConfig(null);
    setView('setup');
  }, [resetConversation]);

  const handleGoHome = useCallback(() => {
    resetConversation();
    setConfig(null);
    setView('home');
  }, [resetConversation]);

  return (
    <div className="min-h-screen bg-white">
      {view !== 'interview' && <Header showBackButton={view === 'setup'} onBack={() => setView('home')} />}
      {view === 'home' && <Hero onStartInterview={handleStartSetup} />}
      {view === 'setup' && <InterviewSetup onStart={handleStartInterview} isLoading={conversationState.status === 'connecting'} />}
      {view === 'interview' && config && <VideoRoom conversationState={conversationState} config={config} onEndInterview={handleEndInterview} getDuration={getDuration} />}
      {view === 'complete' && config && <InterviewComplete config={config} duration={finalDuration} onStartNew={handleStartNew} onGoHome={handleGoHome} />}
    </div>
  );
}

export default App;
