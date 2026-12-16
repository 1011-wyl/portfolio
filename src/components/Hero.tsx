import { Box, Typography } from '@mui/material';
import { githubUser } from '../data/repos';

function Hero() {
  return (
    <Box
      component="section"
      id="hero"
      aria-labelledby="hero-name"
      sx={{
        textAlign: 'center',
        px: 2,
        pt: 'clamp(64px, 13svh, 136px)',
        pb: 'clamp(40px, 7svh, 72px)',
        background: 'radial-gradient(ellipse at center, rgba(5,7,10,.98) 0%, rgba(4,6,8,.86) 30%, rgba(0,0,0,.22) 76%)',
      }}
    >
      <Box sx={{ animation: 'fadeInUp .55s ease-out' }}>
        <Typography
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 2,
            fontSize: 'clamp(.9rem, 1.4vw, 1.12rem)',
            letterSpacing: '.12em',
            color: '#b4c8da',
            fontWeight: 500,
          }}
        >
          2027 届校招
          <Box component="span" aria-hidden="true" sx={{ height: '1em', width: '1px', bgcolor: '#566571' }} />
          AI 产品经理
        </Typography>
        <Typography
          id="hero-name"
          variant="h1"
          sx={{
            my: { xs: 3, sm: 4 },
            fontSize: 'clamp(3.75rem, 12vw, 7.5rem)',
            lineHeight: 1.18,
            letterSpacing: '.04em',
            textIndent: '.04em',
            color: '#c7d6e3',
            backgroundImage: 'linear-gradient(115deg, #eef2f6, #9ab2ca)',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          {githubUser.displayName}
        </Typography>
        <Typography
          sx={{
            fontSize: 'clamp(.875rem, 4.1vw, 1.2rem)',
            lineHeight: 1.9,
            color: '#d6d2ca',
            textWrap: 'balance',
          }}
        >
          我在实习中参与设计直播电商 AI 复盘工具，<br />
          也独立设计了小说创作和旅行规划助手。
        </Typography>
      </Box>
    </Box>
  );
}

export default Hero;
