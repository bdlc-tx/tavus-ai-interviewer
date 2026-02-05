import { useState, useCallback } from 'react';
import { ConversationState, InterviewConfig } from '../types';
import { createInterview, endInterview } from '../utils/tavus';

export function useConversation() {
  const [state, setState] = useState<ConversationState>({
    status: 'idle',
    conversationId: null,
    conversationUrl: null,
    startTime: null,
    endTime: null,
    error: null,
  });

  const startConversation = useCallback(async (config: InterviewConfig) => {
    setState(prev => ({ ...prev, status: 'connecting', error: null }));

    try {
      const conversation = await createInterview(config);
      setState(prev => ({
        ...prev,
        status: 'active',
        conversationId: conversation.conversation_id,
        conversationUrl: conversation.conversation_url,
        startTime: new Date(),
      }));
      return conversation;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to start interview';
      setState(prev => ({ ...prev, status: 'error', error: message }));
      throw error;
    }
  }, []);

  const stopConversation = useCallback(async () => {
    if (!state.conversationId) return;
    try {
      await endInterview(state.conversationId);
      setState(prev => ({ ...prev, status: 'ended', endTime: new Date() }));
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to end interview';
      setState(prev => ({ ...prev, error: message }));
    }
  }, [state.conversationId]);

  const resetConversation = useCallback(() => {
    setState({
      status: 'idle',
      conversationId: null,
      conversationUrl: null,
      startTime: null,
      endTime: null,
      error: null,
    });
  }, []);

  const getDuration = useCallback(() => {
    if (!state.startTime) return 0;
    const end = state.endTime || new Date();
    return Math.floor((end.getTime() - state.startTime.getTime()) / 1000);
  }, [state.startTime, state.endTime]);

  return { state, startConversation, stopConversation, resetConversation, getDuration };
}
