import { useState, useRef, useEffect, useCallback } from 'react';
import { Box, Typography, Button, IconButton, TextField, CircularProgress } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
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
      await new Promise((resolve) => setTimeout(resolve, 320));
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
        await new Promise((resolve) => setTimeout(resolve, 14));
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
        gridTemplateColumns: 'minmax(0, 800px)',
        justifyContent: 'center',
        gap: 3,
        py: { xs: 2, sm: 3 },
        px: { xs: 1.5, sm: 3 },
        position: 'relative',
      }}
    >
      <Button
        variant="contained"
        endIcon={<KeyboardArrowDownIcon />}
        aria-controls="chat-question"
        disabled={loading}
        onClick={() => {
          inputRef.current?.focus({ preventScroll: true });
          inputRef.current?.scrollIntoView({ block: 'nearest' });
        }}
        sx={{
          justifySelf: 'start',
          px: { xs: 2, sm: 3.5 }, minHeight: 46, fontFamily: 'inherit',
          whiteSpace: 'nowrap', fontSize: { xs: '.875rem', sm: '.95rem' },
          bgcolor: '#a8becf', color: '#0a0a0a',
          '&:hover': { bgcolor: '#bed0de' },
          '&:focus-visible': { outline: '2px solid #b7cddd', outlineOffset: 4 },
        }}
      >
        和 AI 聊聊
      </Button>
      <Box
        sx={{
          height: { xs: 'clamp(480px, 100svh - 110px, 720px)', sm: 'clamp(440px, 100svh - 120px, 660px)' },
          display: 'flex',
          flexDirection: 'column',
          borderRadius: 3,
          backgroundColor: 'rgba(143,164,184,0.03)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(143,164,184,0.08)',
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <Box
          sx={{
            px: { xs: 2.5, sm: 3.5 },
            py: 1.8,
            borderBottom: '1px solid rgba(143,164,184,0.08)',
            display: 'flex',
            alignItems: 'center',
            gap: 1.2,
            flexShrink: 0,
          }}
        >
          <Typography
            sx={{
              fontFamily: '"SF Mono", "Fira Code", monospace',
              fontSize: '0.75rem',
              color: '#8ba8c0',
              letterSpacing: '0.12em',
              fontWeight: 600,
            }}
          >
            PROJECT Q&A
          </Typography>
          <Typography
            component="h2"
            id="chat-heading"
            sx={{
              fontSize: { xs: '0.95rem', sm: '1.05rem' },
              fontWeight: 700,
              color: '#e8e0d0',
              lineHeight: 1.3,
            }}
          >
            项目问答
          </Typography>
        </Box>

        {/* Messages */}
        <Box
          ref={listRef}
          sx={{
            flex: 1,
            overflowY: 'auto',
            px: { xs: 2.5, sm: 3.5 },
            py: 2,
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
          {/* Empty state — clean welcome */}
          {messages.length === 0 && (
            <Box
              sx={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: { xs: 3, sm: 5 },
              }}
            >
              {/* Greeting */}
              <Box sx={{ textAlign: 'center' }}>
                <Typography
                  sx={{
                    fontSize: { xs: '1.5rem', sm: '1.8rem' },
                    fontWeight: 700,
                    color: '#e8e0d0',
                    mb: 1,
                    letterSpacing: '-0.01em',
                  }}
                >
                  聊聊我的产品实践
                </Typography>
                <Typography
                  sx={{
                    fontSize: { xs: '0.82rem', sm: '0.88rem' },
                    color: '#abaeb3',
                    lineHeight: 1.6,
                  }}
                >
                  关于产品决策、实习职责、质量与成本
                </Typography>
                <Typography sx={{ fontSize: ".72rem", color: "text.secondary", mt: 1 }}>基于简历的预设问答 · 输入仅在当前页面处理</Typography>
              </Box>

              {/* Prompt cards — 2-column grid, clearly interactive */}
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                  gap: 1.5,
                  width: '100%',
                  maxWidth: 480,
                }}
              >
                {QUICK_PROMPTS.map((qp) => (
                  <Box
                    key={qp.label}
                    component="button"
                    onClick={() => !loading && sendMessage(qp.prompt)}
                    disabled={loading}
                    sx={{
                      all: 'unset',
                      boxSizing: 'border-box',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      px: 2,
                      py: 1.5,
                      borderRadius: 2,
                      border: '1px solid rgba(143,164,184,0.10)',
                      backgroundColor: 'rgba(143,164,184,0.03)',
                      cursor: loading ? 'default' : 'pointer',
                      transition: 'all 0.2s ease',
                      opacity: loading ? 0.4 : 1,
                      '&:hover': {
                        backgroundColor: 'rgba(143,164,184,0.08)',
                        borderColor: 'rgba(143,164,184,0.22)',
                        transform: 'translateY(-1px)',
                      },
                      '&:active': {
                        transform: 'translateY(0)',
                      },
                    }}
                  >
                    <Box
                      sx={{
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        backgroundColor: '#8ba8c0',
                        opacity: 0.5,
                        flexShrink: 0,
                      }}
                    />
                    <Typography
                      sx={{
                        fontSize: '0.8rem',
                        color: '#c2c7cc',
                        fontWeight: 500,
                        textAlign: 'left',
                        lineHeight: 1.4,
                        '&:hover': { color: '#e8e0d0' },
                      }}
                    >
                      {qp.label}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          )}

          {/* Chat messages */}
          {messages.map((msg, i) => (
            <Box
              key={i}
              sx={{
                alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: { xs: '88%', sm: '75%' },
                animation: 'fadeInUp 0.3s ease-out',
              }}
            >
              <Typography
                sx={{
                  fontSize: '0.68rem',
                  color: msg.role === 'user' ? 'rgba(143,164,184,0.55)' : 'rgba(143,164,184,0.45)',
                  mb: 0.4,
                  fontWeight: 600,
                  letterSpacing: '0.03em',
                }}
              >
                {msg.role === 'user' ? '你' : 'AI'}
              </Typography>
              <Box
                sx={{
                  px: 2,
                  py: 1.2,
                  borderRadius: msg.role === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                  backgroundColor:
                    msg.role === 'user'
                      ? 'rgba(143,164,184,0.12)'
                      : 'rgba(255,255,255,0.05)',
                  border: '1px solid',
                  borderColor: msg.role === 'user'
                    ? 'rgba(143,164,184,0.15)'
                    : 'rgba(255,255,255,0.06)',
                }}
              >
                <Typography
                  sx={{
                    color: msg.role === 'user' ? '#d0d8e0' : '#c0c8d0',
                    fontSize: { xs: '0.82rem', sm: '0.87rem' },
                    lineHeight: 1.7,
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
                            backgroundColor: 'rgba(143,164,184,0.6)',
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

        {/* Persistent quick prompts — only show after messages exist */}
        {messages.length > 0 && (
          <Box
            sx={{
              px: { xs: 2, sm: 2.5 },
              py: 1,
              borderTop: '1px solid rgba(143,164,184,0.06)',
              display: 'flex',
              gap: 0.6,
              overflowX: 'auto',
              flexShrink: 0,
              '&::-webkit-scrollbar': { display: 'none' },
              scrollbarWidth: 'none',
            }}
          >
            {QUICK_PROMPTS.map((qp) => (
              <Box
                key={qp.label}
                onClick={() => !loading && sendMessage(qp.prompt)}
                sx={{
                  px: 1.5,
                  py: 0.5,
                  borderRadius: '16px',
                  border: '1px solid rgba(143,164,184,0.12)',
                  backgroundColor: 'rgba(143,164,184,0.05)',
                  color: 'rgba(200,208,216,0.55)',
                  fontSize: '0.72rem',
                  cursor: loading ? 'default' : 'pointer',
                  transition: 'all 0.2s ease',
                  lineHeight: 1.4,
                  userSelect: 'none',
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                  opacity: loading ? 0.4 : 1,
                  '&:hover': {
                    backgroundColor: 'rgba(143,164,184,0.1)',
                    borderColor: 'rgba(143,164,184,0.25)',
                    color: '#e8e0d0',
                  },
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
            py: 1.2,
            borderTop: '1px solid rgba(143,164,184,0.06)',
            display: 'flex',
            gap: 1,
            alignItems: 'flex-end',
            backgroundColor: 'rgba(10,10,10,0.4)',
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
            placeholder="输入你想了解的内容…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={loading}
            variant="standard"
            InputProps={{
              disableUnderline: true,
              sx: {
                color: '#e0e4e8',
                fontSize: '0.85rem',
                backgroundColor: 'rgba(143,164,184,0.06)',
                borderRadius: 2,
                px: 1.5,
                py: 0.8,
                border: '1px solid rgba(143,164,184,0.1)',
                '&::placeholder': { color: 'rgba(255,255,255,0.25)' },
                '&:focus-within': {
                  borderColor: '#a8becf',
                },
              },
            }}
            sx={{
              '& .MuiInputBase-root': {
                backgroundColor: 'rgba(143,164,184,0.06)',
                borderRadius: 2,
              },
            }}
          />
          <IconButton
            aria-label="发送问题"
            onClick={() => sendMessage()}
            disabled={loading || !input.trim()}
            sx={{
              width: 38,
              height: 38,
              border: '1px solid rgba(143,164,184,0.18)',
              backgroundColor: loading || !input.trim()
                ? 'rgba(10,10,10,0.25)'
                : 'rgba(10,10,10,0.55)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              color: input.trim() ? '#c8d8e8' : 'rgba(200,216,232,0.22)',
              '&:hover': {
                backgroundColor: 'rgba(10,10,10,0.80)',
                borderColor: '#8ba8c0',
                color: '#fff',
              },
              '&.Mui-disabled': {
                backgroundColor: 'rgba(10,10,10,0.25)',
                borderColor: 'rgba(143,164,184,0.06)',
                color: 'rgba(200,216,232,0.1)',
              },
              transition: 'all 0.2s',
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
