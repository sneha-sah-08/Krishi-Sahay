import { motion, AnimatePresence } from 'framer-motion';
import { ChatMessage } from '@/lib/api';
import { useAppStore, t } from '@/lib/store';
import { Check, ChevronRight } from 'lucide-react';

interface ChatBubbleProps {
  message: ChatMessage;
  onSuggestionClick?: (suggestion: string) => void;
}

const ChatBubble = ({ message, onSuggestionClick }: ChatBubbleProps) => {
  const { language } = useAppStore();
  const isUser = message.role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 15, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-3`}
    >
      <div className={`max-w-[85%] ${isUser ? 'order-1' : 'order-1'}`}>
        {/* Main bubble */}
        <div
          className={`px-4 py-3 rounded-2xl ${
            isUser
              ? 'bg-gradient-primary text-primary-foreground rounded-br-md'
              : 'bg-card shadow-card border border-border rounded-bl-md'
          }`}
        >
          <p className={`text-[15px] leading-relaxed font-medium ${isUser ? '' : 'text-foreground'}`}>
            {message.content}
          </p>
        </div>

        {/* AI Response extras */}
        {!isUser && message.confidence !== undefined && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-2 space-y-2"
          >
            {/* Confidence */}
            <div className="flex items-center gap-2 px-1">
              <div className="h-1.5 flex-1 rounded-full bg-muted overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${message.confidence}%` }}
                  transition={{ delay: 0.5, duration: 0.8, ease: 'easeOut' }}
                  className="h-full rounded-full bg-gradient-primary"
                />
              </div>
              <span className="text-xs font-bold text-primary">
                {message.confidence}% {t('confidence', language)}
              </span>
            </div>

            {/* Steps */}
            {message.steps && message.steps.length > 0 && (
              <div className="bg-card rounded-xl border border-border p-3 shadow-soft">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">
                  {t('steps', language)}
                </p>
                <div className="space-y-1.5">
                  {message.steps.map((step, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + i * 0.1 }}
                      className="flex items-start gap-2"
                    >
                      <div className="w-5 h-5 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-primary-foreground" />
                      </div>
                      <p className="text-sm text-foreground font-medium">{step}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Suggestions */}
            {message.suggestions && message.suggestions.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {message.suggestions.map((suggestion, i) => (
                  <motion.button
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 + i * 0.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onSuggestionClick?.(suggestion)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground text-xs font-semibold border border-border hover:border-primary/30 transition-colors"
                  >
                    {suggestion}
                    <ChevronRight className="w-3 h-3" />
                  </motion.button>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {/* Timestamp */}
        <p className={`text-[10px] mt-1 px-1 ${isUser ? 'text-right text-muted-foreground' : 'text-muted-foreground'}`}>
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>
    </motion.div>
  );
};

export default ChatBubble;
