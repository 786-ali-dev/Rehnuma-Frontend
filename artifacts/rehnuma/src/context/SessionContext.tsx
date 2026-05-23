import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from "react";

export type Mode = 'plan' | 'agent' | 'guide' | 'research';
export type Persona = 'rehnuma' | 'madadgar' | 'ustaad';
export type PlanStep = { id: string; text: string; status: 'pending' | 'active' | 'done' | 'error' };
export type Message = { id: string; role: 'user' | 'agent'; text: string; timestamp: number };

interface SessionState {
  isConnected: boolean;
  activeMode: Mode;
  activePersona: Persona;
  planSteps: PlanStep[];
  messages: Message[];
  piiConfirmRequest: { placeholder: string; masked: string } | null;
  agentStatus: string;
  livekitToken: string | null;
  livekitUrl: string | null;
  userId: string;
  isDemoMode: boolean;
  roomName: string;

  setIsConnected: (val: boolean) => void;
  setActiveMode: (val: Mode) => void;
  setActivePersona: (val: Persona) => void;
  setLivekitToken: (val: string | null) => void;
  setLivekitUrl: (val: string | null) => void;
  setIsDemoMode: (val: boolean) => void;
  setRoomName: (val: string) => void;
  setPlanSteps: (steps: PlanStep[]) => void;
  addMessage: (msg: Message) => void;
  setAgentStatus: (s: string) => void;
  setPiiConfirmRequest: (req: { placeholder: string; masked: string } | null) => void;
  disconnect: () => void;
  resolvePiiConfirm: (allow: boolean) => void;
}

const SessionContext = createContext<SessionState | null>(null);

const DEMO_PLAN_STEPS: PlanStep[] = [
  { id: '1', text: 'Navigate to bisp.gov.pk', status: 'done' },
  { id: '2', text: 'Click Apply for Ehsaas Program', status: 'done' },
  { id: '3', text: 'Fill in CNIC field', status: 'active' },
  { id: '4', text: 'Upload required documents', status: 'pending' },
  { id: '5', text: 'Submit application form', status: 'pending' },
];

const DEMO_MESSAGES: Message[] = [
  { id: '1', role: 'agent', text: 'Hello! I am ready to help you with your BISP application.', timestamp: Date.now() - 60000 },
  { id: '2', role: 'user', text: 'I need to fill out the form', timestamp: Date.now() - 50000 },
  { id: '3', role: 'agent', text: 'I am in Guide mode. I have opened the BISP portal in a separate browser window. Please follow along as I walk you through each step.', timestamp: Date.now() - 40000 },
];

const DEMO_FOLLOWUP_AGENT = [
  'Now entering your CNIC number in the form field.',
  'The CNIC field has been filled. Moving to the next field.',
  'Please confirm the information before I submit the form.',
];
const DEMO_FOLLOWUP_USER = [
  'What is the next step?',
  'Looks correct, continue.',
  'Thank you for the help.',
];

export function SessionProvider({ children }: { children: ReactNode }) {
  const [userId] = useState(() => {
    const saved = localStorage.getItem('rehnuma-user-id');
    if (saved) return saved;
    const newId = 'guest-' + Math.random().toString(36).slice(2, 7);
    localStorage.setItem('rehnuma-user-id', newId);
    return newId;
  });

  const [isConnected, setIsConnected] = useState(false);
  const [activeMode, setActiveMode] = useState<Mode>('guide');
  const [activePersona, setActivePersona] = useState<Persona>('rehnuma');
  const [planSteps, setPlanSteps] = useState<PlanStep[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [piiConfirmRequest, setPiiConfirmRequest] = useState<{ placeholder: string; masked: string } | null>(null);
  const [agentStatus, setAgentStatus] = useState('Idle');
  const [livekitToken, setLivekitToken] = useState<string | null>(null);
  const [livekitUrl, setLivekitUrl] = useState<string | null>(null);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [roomName, setRoomName] = useState('');

  const addMessage = useCallback((msg: Message) => {
    setMessages(prev => [...prev, msg]);
  }, []);

  // Demo mode simulation
  useEffect(() => {
    if (!isDemoMode) return;

    setPlanSteps(DEMO_PLAN_STEPS);
    setMessages(DEMO_MESSAGES);
    setAgentStatus('Guiding — Step 3 of 5');
    setIsConnected(true);

    let agentIdx = 0;
    let userIdx = 0;
    let turn: 'agent' | 'user' = 'agent';

    const timer = setInterval(() => {
      if (turn === 'agent' && agentIdx < DEMO_FOLLOWUP_AGENT.length) {
        setMessages(prev => [...prev, {
          id: Date.now().toString(),
          role: 'agent',
          text: DEMO_FOLLOWUP_AGENT[agentIdx++],
          timestamp: Date.now(),
        }]);
        turn = 'user';
      } else if (turn === 'user' && userIdx < DEMO_FOLLOWUP_USER.length) {
        setMessages(prev => [...prev, {
          id: Date.now().toString(),
          role: 'user',
          text: DEMO_FOLLOWUP_USER[userIdx++],
          timestamp: Date.now(),
        }]);
        turn = 'agent';
      }
    }, 4000);

    return () => clearInterval(timer);
  }, [isDemoMode]);

  const disconnect = useCallback(() => {
    setIsConnected(false);
    setLivekitToken(null);
    setLivekitUrl(null);
    setIsDemoMode(false);
    setMessages([]);
    setPlanSteps([]);
    setAgentStatus('Idle');
    setRoomName('');
  }, []);

  const resolvePiiConfirm = useCallback((_allow: boolean) => {
    setPiiConfirmRequest(null);
  }, []);

  return (
    <SessionContext.Provider value={{
      isConnected,
      activeMode,
      activePersona,
      planSteps,
      messages,
      piiConfirmRequest,
      agentStatus,
      livekitToken,
      livekitUrl,
      userId,
      isDemoMode,
      roomName,
      setIsConnected,
      setActiveMode,
      setActivePersona,
      setLivekitToken,
      setLivekitUrl,
      setIsDemoMode,
      setRoomName,
      setPlanSteps,
      addMessage,
      setAgentStatus,
      setPiiConfirmRequest,
      disconnect,
      resolvePiiConfirm,
    }}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error('useSession must be used within SessionProvider');
  return ctx;
}
