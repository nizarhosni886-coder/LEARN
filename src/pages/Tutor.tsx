import { useState, useRef, useEffect } from 'react';
import { Send, MessageSquareText, Sparkles, Bot, User } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { PageHeader, EmptyState } from '@/components/ui/Feedback';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

const SUGGESTED_PROMPTS = [
  'Explain the chain rule for derivatives',
  'How do I solve quadratic equations?',
  'What is the difference between velocity and speed?',
  'Help me understand projectile motion',
  'Explain logarithms and their properties',
  'What are the trigonometric identities I need to know?',
];

// Simple knowledge base for common math/physics questions
function generateResponse(question: string): string {
  const q = question.toLowerCase();

  if (q.includes('chain rule')) {
    return `The chain rule is used to find the derivative of a composite function.\n\nIf f(x) = g(h(x)), then:\n\nf'(x) = g'(h(x)) · h'(x)\n\nExample: f(x) = (3x² + 1)⁵\n\nLet g(u) = u⁵ and h(x) = 3x² + 1\n• g'(u) = 5u⁴\n• h'(x) = 6x\n\nSo f'(x) = 5(3x² + 1)⁴ · 6x = 30x(3x² + 1)⁴\n\nThe key is to identify the "outer" and "inner" functions, differentiate each separately, then multiply.`;
  }

  if (q.includes('quadratic')) {
    return `A quadratic equation has the form: ax² + bx + c = 0 (where a ≠ 0)\n\nYou can solve it using the quadratic formula:\n\nx = (-b ± √(b² - 4ac)) / 2a\n\nThe discriminant Δ = b² - 4ac tells you about the roots:\n• Δ > 0: two distinct real roots\n• Δ = 0: one repeated real root\n• Δ < 0: two complex roots\n\nExample: 2x² + 3x - 5 = 0\n• a=2, b=3, c=-5\n• Δ = 9 + 40 = 49\n• x = (-3 ± 7) / 4\n• x = 1 or x = -5/2\n\nYou can also factor or complete the square.`;
  }

  if (q.includes('velocity') || q.includes('speed')) {
    return `Speed and velocity are related but distinct concepts:\n\n• Speed is a scalar — it only has magnitude (how fast you're going). Units: m/s.\n• Velocity is a vector — it has both magnitude and direction. Units: m/s in a specified direction.\n\nAverage speed = total distance / total time\nAverage velocity = displacement / time (displacement is a vector)\n\nFor example, if you drive 60 km north then 60 km south in 2 hours:\n• Average speed = 120 km / 2 h = 60 km/h\n• Average velocity = 0 km/h (you ended where you started — displacement is zero)\n\nInstantaneous velocity is the derivative of position with respect to time: v = dx/dt`;
  }

  if (q.includes('projectile')) {
    return `Projectile motion describes the path of an object launched into the air under gravity.\n\nKey assumptions: no air resistance, constant gravitational acceleration g.\n\nFor initial velocity v₀ at angle θ:\n• Horizontal velocity: vx = v₀ cos(θ) — constant\n• Vertical velocity: vy = v₀ sin(θ) - gt — decreases due to gravity\n\nKey formulas:\n• Time of flight: T = 2v₀sin(θ) / g\n• Maximum height: H = (v₀sin(θ))² / 2g\n• Range: R = v₀² sin(2θ) / g\n\nThe trajectory is a parabola. The maximum range occurs at θ = 45°.\n\nThe horizontal and vertical motions are independent — you can analyze them separately.`;
  }

  if (q.includes('logarithm')) {
    return `Logarithms are the inverse of exponentials.\n\nlog_b(x) = y means b^y = x\n\nKey properties:\n• log_b(xy) = log_b(x) + log_b(y) — product rule\n• log_b(x/y) = log_b(x) - log_b(y) — quotient rule\n• log_b(x^n) = n · log_b(x) — power rule\n• log_b(b) = 1\n• log_b(1) = 0\n• b^(log_b(x)) = x — inverse property\n• Change of base: log_a(x) = log_b(x) / log_b(a)\n\nCommon logarithms: log(x) usually means log₁₀(x)\nNatural logarithms: ln(x) means log_e(x) where e ≈ 2.718\n\nExample: log₂(8) = 3 because 2³ = 8`;
  }

  if (q.includes('trigonometric') || q.includes('trig') || q.includes('identities')) {
    return `Key trigonometric identities for the BAC:\n\nPythagorean identities:\n• sin²θ + cos²θ = 1\n• 1 + tan²θ = sec²θ\n• 1 + cot²θ = csc²θ\n\nSum and difference:\n• sin(A±B) = sinA cosB ± cosA sinB\n• cos(A±B) = cosA cosB ∓ sinA sinB\n• tan(A±B) = (tanA ± tanB) / (1 ∓ tanA tanB)\n\nDouble angle:\n• sin(2θ) = 2 sinθ cosθ\n• cos(2θ) = cos²θ - sin²θ = 2cos²θ - 1 = 1 - 2sin²θ\n• tan(2θ) = 2tanθ / (1 - tan²θ)\n\nHalf angle:\n• sin²(θ/2) = (1 - cosθ) / 2\n• cos²(θ/2) = (1 + cosθ) / 2`;
  }

  return `I can help you with BAC topics in mathematics and physics! Try asking me about:\n\n• Derivatives and the chain rule\n• Quadratic equations\n• Trigonometric identities\n• Logarithms\n• Projectile motion\n• Velocity vs. speed\n• Limits and continuity\n• Integration\n• Functions and their properties\n\nWhat would you like to explore?`;
}

export function TutorPage({ onNavigate }: { onNavigate: (p: string) => void }) {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, thinking]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { role: 'user', content: text, timestamp: Date.now() };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setThinking(true);

    // Simulate AI response
    setTimeout(() => {
      const response = generateResponse(text);
      const assistantMsg: Message = { role: 'assistant', content: response, timestamp: Date.now() };
      setMessages((prev) => [...prev, assistantMsg]);
      setThinking(false);
    }, 600);
  };

  return (
    <div className="animate-fade-in h-[calc(100vh-8rem)] flex flex-col">
      <PageHeader title="AI Tutor" subtitle="Ask questions and get explanations for BAC topics." />

      <div className="flex-1 flex flex-col min-h-0">
        {/* Messages */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-4 pb-4">
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full">
              <div className="w-14 h-14 rounded-2xl bg-primary-100 dark:bg-primary-500/15 flex items-center justify-center mb-4">
                <Sparkles className="w-7 h-7 text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="font-semibold text-content mb-1">Ask me anything</h3>
              <p className="text-sm text-content-muted mb-6 text-center max-w-sm">
                I can explain BAC concepts, work through examples, and help you understand difficult topics.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-w-lg w-full">
                {SUGGESTED_PROMPTS.map((prompt, i) => (
                  <button
                    key={i}
                    onClick={() => sendMessage(prompt)}
                    className="text-left rounded-xl border border-border bg-surface px-4 py-3 text-sm text-content-muted hover:bg-surface-hover hover:border-primary-300 dark:hover:border-primary-500/30 transition-colors"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                msg.role === 'user'
                  ? 'bg-primary-600 text-white'
                  : 'bg-surface-muted text-content-subtle'
              }`}>
                {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>
              <div className={`rounded-2xl px-4 py-3 max-w-[80%] ${
                msg.role === 'user'
                  ? 'bg-primary-600 text-white'
                  : 'bg-surface border border-border text-content'
              }`}>
                <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.content}</p>
              </div>
            </div>
          ))}

          {thinking && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-surface-muted flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 text-content-subtle" />
              </div>
              <div className="rounded-2xl bg-surface border border-border px-4 py-3">
                <div className="flex gap-1">
                  <span className="w-2 h-2 rounded-full bg-content-subtle animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 rounded-full bg-content-subtle animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 rounded-full bg-content-subtle animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="border-t pt-4" style={{ borderColor: 'var(--border)' }}>
          <form
            onSubmit={(e) => { e.preventDefault(); sendMessage(input); }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question..."
              className="input flex-1"
              disabled={thinking}
            />
            <button type="submit" disabled={!input.trim() || thinking} className="btn-primary">
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
