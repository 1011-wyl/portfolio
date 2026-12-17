import { useState, useRef, useEffect, useCallback } from 'react';
import { Box, Typography, Button, IconButton, TextField, CircularProgress } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import { QUICK_PROMPTS, answerFor } from '../data/productChat';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

function AiChat(): JSX.Element {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = useCallback(async (text?: string) => {
    const trimmed = (text ?? input).trim();
    if (!trimmed || loading) return;

    setInput('');
    setMessages((prev) => [...prev, { role: 'user', content: trimmed }]);

    setLoading(true);
    const assistantMsg: Message = { role: 'assistant', content: '' };
    setMessages((prev) => [...prev, assistantMsg]);

    try {
      const answer = answerFor(trimmed);
      await new Promise((resolve) => setTimeout(resolve, 260));
      for (let end = 4; end < answer.length + 4; end += 4) {
        const content = answer.slice(0, end);
        setMessages((prev) => {
          const updated = [...prev];
          const last = updated[updated.length - 1];
          if (last?.role === 'assistant') {
            updated[updated.length - 1] = { ...last, content };
          }
          return updated;
        });
        await new Promise((resolve) => setTimeout(resolve, 12));
      }
    } catch {
      setMessages((prev) => [
        ...prev.slice(0, -1),
        { role: 'assistant', content: '回答加载失败，请点击预设问题重试。' },
      ]);
    } finally {
      setLoading(false);
    }
  }, [input, loading]);

  const handleReset = () => {
    if (loading) return;
    setMessages([]);
    setInput('');
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <Box
      component="section"
      id="ai-chat"
      aria-labelledby="chat-heading"
      sx={{
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 840px)',
        justifyContent: 'center',
        gap: 2.5,
        py: { xs: 3, sm: 5 },
        px: { xs: 1.5, sm: 3 },
        position: 'relative',
      }}
    >
      <Box
        sx={{
          height: { xs: 'clamp(460px, 85svh, 640px)', sm: 'clamp(460px, 72svh, 620px)' },
          display: 'flex',
          flexDirection: 'column',
          borderRadius: 3,
          backgroundColor: 'rgba(14, 16, 18, 0.92)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid #2b3035',
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <Box
          sx={{
            px: { xs: 2.5, sm: 3.5 },
            py: 1.6,
            borderBottom: '1px solid rgba(143,164,184,0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
            flexShrink: 0,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1.5, flexWrap: 'wrap' }}>
            <Typography
              component="h2"
              id="chat-heading"
              sx={{
                fontSize: { xs: '1rem', sm: '1.1rem' },
                fontWeight: 700,
                color: '#e8e0d0',
                lineHeight: 1.3,
              }}
            >
              项目与面试问答
            </Typography>
            <Typography sx={{ fontSize: '0.78rem', color: '#9aa7b4' }}>
              基于简历的本地预设问答
            </Typography>
          </Box>
          {messages.length > 0 && (
            <Button
              size="small"
              startIcon={<RestartAltIcon sx={{ fontSize: 16 }} />}
              onClick={handleReset}
              disabled={loading}
              sx={{
                minHeight: 32,
                px: 1.4,
                fontSize: '0.76rem',
                fontFamily: 'inherit',
                color: '#b4c8da',
                border: '1px solid rgba(143,164,184,0.2)',
                borderRadius: '8px',
                whiteSpace: 'nowrap',
                flexShrink: 0,
                '&:hover': { bgcolor: 'rgba(143,164,184,0.1)', borderColor: 'rgba(143,164,184,0.38)' },
              }}
            >
              重置对话
            </Button>
          )}
        </Box>

        {/* Messages */}
        <Box
          ref={listRef}
          sx={{
            flex: 1,
            overflowY: 'auto',
            px: { xs: 2.5, sm: 3.5 },
            py: 2.5,
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
            scrollBehavior: 'smooth',
            '&::-webkit-scrollbar': { width: 3 },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: 'rgba(143,164,184,0.2)',
              borderRadius: 2,
            },
          }}
        >
          {messages.length === 0 && (
            <Box
              sx={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: { xs: 2.5, sm: 3.5 },
              }}
            >
              <Box sx={{ textAlign: 'center', maxWidth: 460 }}>
                <Typography
                  sx={{
                    fontSize: { xs: '1.35rem', sm: '1.6rem' },
                    fontWeight: 700,
                    color: '#e8e0d0',
                    mb: 0.8,
                    letterSpacing: '-0.01em',
                    textWrap: 'balance',
                  }}
                >
                  快速了解我的产品思考
                </Typography>
                <Typography
                  sx={{
                    fontSize: { xs: '0.84rem', sm: '0.88rem' },
                    color: '#a4b2be',
                    lineHeight: 1.65,
                  }}
                >
                  点击下方常见面试问题，或输入关键词了解实习职责、需求决策、质量验证与技术背景
                </Typography>
              </Box>

              {/* Prompt cards — clean accessible buttons without decorative dots */}
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                  gap: 1.25,
                  width: '100%',
                  maxWidth: 540,
                }}
              >
                {QUICK_PROMPTS.map((qp) => (
                  <Box
                    key={qp.label}
                    component="button"
                    type="button"
                    onClick={() => !loading && sendMessage(qp.prompt)}
                    disabled={loading}
                    sx={{
                      all: 'unset',
                      boxSizing: 'border-box',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'flex-start',
                      gap: 0.3,
                      px: 2,
                      py: 1.3,
                      minHeight: 44,
                      borderRadius: '10px',
                      border: '1px solid rgba(143,164,184,0.14)',
                      backgroundColor: 'rgba(143,164,184,0.04)',
                      cursor: loading ? 'default' : 'pointer',
                      transition: 'background-color 0.16s ease, border-color 0.16s ease, transform 0.16s ease',
                      opacity: loading ? 0.45 : 1,
                      '&:hover': {
                        backgroundColor: 'rgba(143,164,184,0.1)',
                        borderColor: 'rgba(168,190,207,0.35)',
                        transform: 'translateY(-1px)',
                      },
                      '&:focus-visible': { outline: '2px solid #b7cddd', outlineOffset: 2 },
                    }}
                  >
                    <Typography sx={{ fontSize: '0.84rem', color: '#e8e0d0', fontWeight: 600, lineHeight: 1.4 }}>
                      {qp.label}
                    </Typography>
                    <Typography sx={{ fontSize: '0.75rem', color: '#9aa7b4', lineHeight: 1.35 }}>
                      {qp.prompt}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          )}

          {messages.map((msg, i) => (
            <Box
              key={i}
              sx={{
                alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: { xs: '88%', sm: '78%' },
                animation: 'fadeInUp 0.25s ease-out',
              }}
            >
              <Typography
                sx={{
                  fontSize: '0.72rem',
                  color: msg.role === 'user' ? '#9cb2c6' : '#8e9aa6',
                  mb: 0.4,
                  fontWeight: 600,
                }}
              >
                {msg.role === 'user' ? '你的提问' : '简历问答'}
              </Typography>
              <Box
                sx={{
                  px: 2,
                  py: 1.25,
                  borderRadius: msg.role === 'user' ? '12px 12px 4px 12px' : '12px 12px 12px 4px',
                  backgroundColor:
                    msg.role === 'user'
                      ? 'rgba(168,190,207,0.14)'
                      : 'rgba(255,255,255,0.04)',
                  border: '1px solid',
                  borderColor: msg.role === 'user'
                    ? 'rgba(168,190,207,0.22)'
                    : 'rgba(255,255,255,0.08)',
                }}
              >
                <Typography
                  sx={{
                    color: msg.role === 'user' ? '#eef2f6' : '#d4cfc6',
                    fontSize: { xs: '0.85rem', sm: '0.9rem' },
                    lineHeight: 1.75,
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                  }}
                >
                  {msg.content}
                  {loading && i === messages.length - 1 && msg.role === 'assistant' && !msg.content && (
                    <Box component="span" sx={{ display: 'inline-flex', gap: 0.4, ml: 0.5, verticalAlign: 'middle' }}>
                      {[0, 0.2, 0.4].map((d) => (
                        <Box
                          key={d}
                          component="span"
                          sx={{
                            animation: 'dotPulse 1.4s infinite both',
                            animationDelay: `${d}s`,
                            width: 5,
                            height: 5,
                            borderRadius: '50%',
                            backgroundColor: 'rgba(143,164,184,0.65)',
                            display: 'inline-block',
                          }}
                        />
                      ))}
                    </Box>
                  )}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>

        {/* Persistent quick prompts after messages exist */}
        {messages.length > 0 && (
          <Box
            sx={{
              px: { xs: 2, sm: 2.5 },
              py: 1,
              borderTop: '1px solid rgba(143,164,184,0.08)',
              display: 'flex',
              gap: 0.75,
              overflowX: 'auto',
              flexShrink: 0,
              '&::-webkit-scrollbar': { display: 'none' },
              scrollbarWidth: 'none',
            }}
          >
            {QUICK_PROMPTS.map((qp) => (
              <Box
                key={qp.label}
                component="button"
                type="button"
                disabled={loading}
                onClick={() => !loading && sendMessage(qp.prompt)}
                sx={{
                  all: 'unset',
                  boxSizing: 'border-box',
                  px: 1.5,
                  minHeight: 34,
                  display: 'inline-flex',
                  alignItems: 'center',
                  borderRadius: '8px',
                  border: '1px solid rgba(143,164,184,0.16)',
                  backgroundColor: 'rgba(143,164,184,0.05)',
                  color: '#c2c7cc',
                  fontSize: '0.76rem',
                  cursor: loading ? 'default' : 'pointer',
                  transition: 'all 0.16s ease',
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                  opacity: loading ? 0.45 : 1,
                  '&:hover': {
                    backgroundColor: 'rgba(143,164,184,0.12)',
                    borderColor: 'rgba(168,190,207,0.35)',
                    color: '#fff',
                  },
                  '&:focus-visible': { outline: '2px solid #b7cddd', outlineOffset: 2 },
                }}
              >
                {qp.label}
              </Box>
            ))}
          </Box>
        )}

        {/* Input bar */}
        <Box
          sx={{
            px: { xs: 2, sm: 2.5 },
            py: 1.25,
            borderTop: '1px solid rgba(143,164,184,0.08)',
            display: 'flex',
            gap: 1,
            alignItems: 'flex-end',
            backgroundColor: 'rgba(10,10,10,0.45)',
            flexShrink: 0,
          }}
        >
          <TextField
            id="chat-question"
            inputRef={inputRef}
            inputProps={{ 'aria-label': '输入项目问题', style: { scrollMarginBottom: 28 } }}
            fullWidth
            multiline
            maxRows={3}
            placeholder="输入想了解的关键词，例如：OmniStream、月下疑局、成本控制、集美大学…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={loading}
            variant="standard"
            InputProps={{
              disableUnderline: true,
              sx: {
                color: '#e8e0d0',
                fontSize: '0.88rem',
                backgroundColor: 'rgba(143,164,184,0.06)',
                borderRadius: '8px',
                px: 1.5,
                py: 0.9,
                border: '1px solid rgba(143,164,184,0.14)',
                '&::placeholder': { color: 'rgba(255,255,255,0.3)' },
                '&:focus-within': {
                  borderColor: '#a8becf',
                },
              },
            }}
            sx={{
              '& .MuiInputBase-root': {
                backgroundColor: 'rgba(143,164,184,0.06)',
                borderRadius: '8px',
              },
            }}
          />
          <IconButton
            aria-label="发送问题"
            onClick={() => sendMessage()}
            disabled={loading || !input.trim()}
            sx={{
              width: 40,
              height: 40,
              border: '1px solid rgba(143,164,184,0.22)',
              backgroundColor: loading || !input.trim()
                ? 'rgba(10,10,10,0.25)'
                : '#a8becf',
              color: input.trim() ? '#0a0a0a' : 'rgba(200,216,232,0.28)',
              '&:hover': {
                backgroundColor: input.trim() ? '#c2d4e2' : 'rgba(10,10,10,0.5)',
              },
              '&.Mui-disabled': {
                backgroundColor: 'rgba(10,10,10,0.25)',
                borderColor: 'rgba(143,164,184,0.08)',
                color: 'rgba(200,216,232,0.18)',
              },
              transition: 'all 0.16s ease',
              flexShrink: 0,
            }}
          >
            {loading ? (
              <CircularProgress size={18} sx={{ color: '#8fa4b8' }} />
            ) : (
              <SendIcon sx={{ fontSize: 18 }} />
            )}
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
}

export default AiChat;
