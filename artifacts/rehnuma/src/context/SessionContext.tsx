import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from "react";
import { useDataChannel, useRoomContext, useLocalParticipant } from "@livekit/components-react";

export type Mode = 'plan' | 'agent' | 'guide' | 'research';
export type Persona = 'rehnuma' | 'madadgar' | 'ustaad';
export type PlanStep = { id: string; text: string; status: 'pending' | 'active' | 'done' | 'error' };
export type Message = { id: string; role: 'user' | 'agent'; text: string; timestamp: number };

interface SessionState {
  isConnected: boolean;
  activeMode: Mode;
  activePersona: Persona;
  cursor: { x: number; y: number; label: string; visible: boolean };
  planSteps: PlanStep[];
  messages: Message[];
  piiConfirmRequest: { placeholder: string; masked: string } | null;
  agentScreenshot: string | null;
  agentStatus: string;
  livekitToken: string | null;
  userId: string;
  isDemoMode: boolean;
  
  setIsConnected: (val: boolean) => void;
  setActiveMode: (val: Mode) => void;
  setActivePersona: (val: Persona) => void;
  setLivekitToken: (val: string | null) => void;
  setIsDemoMode: (val: boolean) => void;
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
  { id: '1', role: 'agent', text: 'Assalam-o-Alaikum! Main aapki BISP application mein madad karoon gi.', timestamp: Date.now() - 60000 },
  { id: '2', role: 'user', text: 'Mujhe form bharna hai', timestamp: Date.now() - 50000 },
  { id: '3', role: 'agent', text: 'Bilkul. Main Guide mode mein hoon. Pehle bisp.gov.pk par jayenge...', timestamp: Date.now() - 40000 },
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
  const [cursor, setCursor] = useState({ x: 50, y: 50, label: 'Rehnuma', visible: false });
  const [planSteps, setPlanSteps] = useState<PlanStep[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [piiConfirmRequest, setPiiConfirmRequest] = useState<{ placeholder: string; masked: string } | null>(null);
  const [agentScreenshot, setAgentScreenshot] = useState<string | null>(null);
  const [agentStatus, setAgentStatus] = useState('Idle');
  const [livekitToken, setLivekitToken] = useState<string | null>(null);
  const [isDemoMode, setIsDemoMode] = useState(false);

  // Load demo data if in demo mode
  useEffect(() => {
    if (isDemoMode) {
      setPlanSteps(DEMO_PLAN_STEPS);
      setMessages(DEMO_MESSAGES);
      setCursor({ x: 20, y: 20, label: 'Rehnuma', visible: true });
      setAgentStatus('Guiding user...');
      setIsConnected(true);

      const messageTimer = setInterval(() => {
        setMessages(prev => {
          const isUser = prev.length % 2 === 0;
          return [...prev, {
            id: Date.now().toString(),
            role: isUser ? 'user' : 'agent',
            text: isUser ? 'Next step kya hai?' : 'Ab apna CNIC number enter karein.',
            timestamp: Date.now()
          }];
        });
      }, 5000);

      const cursorTimer = setInterval(() => {
        setCursor(prev => ({
          ...prev,
          x: Math.max(10, Math.min(90, prev.x + (Math.random() * 20 - 10))),
          y: Math.max(10, Math.min(90, prev.y + (Math.random() * 20 - 10))),
        }));
      }, 2000);

      return () => {
        clearInterval(messageTimer);
        clearInterval(cursorTimer);
      };
    }
  }, [isDemoMode]);

  const disconnect = useCallback(() => {
    setIsConnected(false);
    setLivekitToken(null);
    setIsDemoMode(false);
    setMessages([]);
    setPlanSteps([]);
    setAgentScreenshot(null);
    setCursor({ x: 50, y: 50, label: 'Rehnuma', visible: false });
    setAgentStatus('Idle');
  }, []);

  const resolvePiiConfirm = useCallback((allow: boolean) => {
    setPiiConfirmRequest(null);
    // In a real app, send response over datachannel
  }, []);

  return (
    <SessionContext.Provider value={{
      isConnected,
      activeMode,
      activePersona,
      cursor,
      planSteps,
      messages,
      piiConfirmRequest,
      agentScreenshot,
      agentStatus,
      livekitToken,
      userId,
      isDemoMode,
      setIsConnected,
      setActiveMode,
      setActivePersona,
      setLivekitToken,
      setIsDemoMode,
      disconnect,
      resolvePiiConfirm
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
