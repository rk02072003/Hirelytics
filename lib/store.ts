import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AssessmentState {
  // Session data
  sessionId: string | null;
  candidateId: string | null;
  candidateName: string | null;
  candidateEmail: string | null;
  
  // Assessment progress
  currentStage: 'resume' | 'onboarding' | 'coding' | 'rapid-fire' | 'behavioral' | 'processing' | 'complete';
  resumeUploaded: boolean;
  codingCompleted: boolean;
  rapidFireCompleted: boolean;
  behavioralCompleted: boolean;
  
  // Assessment data
  resumeData: any | null;
  codingSubmissionId: string | null;
  rapidFireSubmissionId: string | null;
  behavioralTaskId: string | null;
  
  // Actions
  setSession: (sessionId: string, candidateId: string, name: string, email: string) => void;
  setResumeData: (data: any) => void;
  setCurrentStage: (stage: AssessmentState['currentStage']) => void;
  setCodingCompleted: (submissionId: string) => void;
  setRapidFireCompleted: (submissionId: string) => void;
  setBehavioralCompleted: (taskId: string) => void;
  clearSession: () => void;
  reset: () => void;
}

const initialState = {
  sessionId: null,
  candidateId: null,
  candidateName: null,
  candidateEmail: null,
  currentStage: 'resume' as const,
  resumeUploaded: false,
  codingCompleted: false,
  rapidFireCompleted: false,
  behavioralCompleted: false,
  resumeData: null,
  codingSubmissionId: null,
  rapidFireSubmissionId: null,
  behavioralTaskId: null,
};

export const useAssessmentStore = create<AssessmentState>()(
  persist(
    (set) => ({
      ...initialState,
      
      setSession: (sessionId, candidateId, name, email) => {
        set({
          sessionId,
          candidateId,
          candidateName: name,
          candidateEmail: email,
        });
        // Also store in localStorage for backward compatibility
        localStorage.setItem('session_id', sessionId);
        localStorage.setItem('candidate_id', candidateId);
      },
      
      setResumeData: (data) => {
        set({
          resumeData: data,
          resumeUploaded: true,
          currentStage: 'onboarding',
        });
      },
      
      setCurrentStage: (stage) => {
        set({ currentStage: stage });
      },
      
      setCodingCompleted: (submissionId) => {
        set({
          codingCompleted: true,
          codingSubmissionId: submissionId,
          currentStage: 'rapid-fire',
        });
      },
      
      setRapidFireCompleted: (submissionId) => {
        set({
          rapidFireCompleted: true,
          rapidFireSubmissionId: submissionId,
          currentStage: 'behavioral',
        });
      },
      
      setBehavioralCompleted: (taskId) => {
        set({
          behavioralCompleted: true,
          behavioralTaskId: taskId,
          currentStage: 'processing',
        });
      },
      
      clearSession: () => {
        localStorage.removeItem('session_id');
        localStorage.removeItem('candidate_id');
        localStorage.removeItem('assessment_task_id');
      },
      
      reset: () => {
        set(initialState);
        localStorage.removeItem('session_id');
        localStorage.removeItem('candidate_id');
        localStorage.removeItem('assessment_task_id');
      },
    }),
    {
      name: 'smarthire-assessment',
      partialize: (state) => ({
        sessionId: state.sessionId,
        candidateId: state.candidateId,
        candidateName: state.candidateName,
        candidateEmail: state.candidateEmail,
        currentStage: state.currentStage,
        resumeUploaded: state.resumeUploaded,
        codingCompleted: state.codingCompleted,
        rapidFireCompleted: state.rapidFireCompleted,
        behavioralCompleted: state.behavioralCompleted,
        resumeData: state.resumeData,
        codingSubmissionId: state.codingSubmissionId,
        rapidFireSubmissionId: state.rapidFireSubmissionId,
        behavioralTaskId: state.behavioralTaskId,
      }),
    }
  )
);
