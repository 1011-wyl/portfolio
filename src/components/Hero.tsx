import { Box, Button, Typography } from '@mui/material';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import PictureAsPdfOutlinedIcon from '@mui/icons-material/PictureAsPdfOutlined';
import { githubUser } from '../data/repos';

interface HeroProps {
  onOpenResume: () => void;
}

function Hero({ onOpenResume }: HeroProps) {
  return (
    <Box
      component="section"
      id="hero"
      aria-labelledby="hero-name"
      sx={{
        textAlign: 'center',
        px: 2.5,
        pt: 'clamp(48px, 10svh, 108px)',
        pb: 'clamp(36px, 6svh, 64px)',
        background: 'radial-gradient(ellipse at center, rgba(5,7,10,.98) 0%, rgba(4,6,8,.86) 30%, rgba(0,0,0,.22) 76%)',
      }}
    >
      <Box sx={{ animation: 'fadeInUp .55s ease-out', maxWidth: 760, mx: 'auto' }}>
        <Typography
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 2,
            fontSize: 'clamp(.875rem, 1.4vw, 1.05rem)',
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
            my: { xs: 2.5, sm: 3.5 },
            fontSize: 'clamp(3.4rem, 11vw, 7rem)',
            lineHeight: 1.15,
            letterSpacing: '.04em',
            textIndent: '.04em',
            color: '#c7d6e3',
            backgroundImage: 'linear-gradient(115deg, #eef2f6, #9ab2ca)',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textWrap: 'balance',
          }}
        >
          {githubUser.displayName}
        </Typography>
        <Typography
          sx={{
            fontSize: 'clamp(.92rem, 3.8vw, 1.15rem)',
            lineHeight: 1.85,
            color: '#d6d2ca',
            textWrap: 'balance',
          }}
        >
          我在实习中参与设计直播电商 AI 复盘工具，<br />
          也独立设计了小说创作和旅行规划助手。
        </Typography>

        <Box
          sx={{
            mt: { xs: 3.5, sm: 4 },
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 1.5,
          }}
        >
          <Button
            component="a"
            href="#timeline"
            variant="contained"
            endIcon={<ArrowDownwardIcon sx={{ fontSize: 16 }} />}
            sx={{
              px: 3,
              minHeight: 44,
              fontFamily: 'inherit',
              fontSize: '0.88rem',
              fontWeight: 600,
              whiteSpace: 'nowrap',
              bgcolor: '#a8becf',
              color: '#0a0a0a',
              borderRadius: '8px',
              boxShadow: 'none',
              '&:hover': { bgcolor: '#c2d4e2', boxShadow: 'none' },
              '&:focus-visible': { outline: '2px solid #b7cddd', outlineOffset: 3 },
            }}
          >
            查看实习与项目案例
          </Button>
          <Button
            variant="outlined"
            startIcon={<PictureAsPdfOutlinedIcon sx={{ fontSize: 17 }} />}
            onClick={onOpenResume}
            sx={{
              px: 2.5,
              minHeight: 44,
              fontFamily: 'inherit',
              fontSize: '0.88rem',
              fontWeight: 500,
              whiteSpace: 'nowrap',
              color: '#d6d2ca',
              borderColor: 'rgba(143, 164, 184, 0.28)',
              borderRadius: '8px',
              '&:hover': {
                borderColor: '#a8becf',
                color: '#eef2f6',
                bgcolor: 'rgba(143, 164, 184, 0.08)',
              },
              '&:focus-visible': { outline: '2px solid #b7cddd', outlineOffset: 3 },
            }}
          >
            预览简历
          </Button>
        </Box>

        <Box
          sx={{
            mt: { xs: 3.5, sm: 4.5 },
            pt: 2.5,
            borderTop: '1px solid rgba(143, 164, 184, 0.1)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: { xs: '6px 12px', sm: '8px 18px' },
            color: '#9aa7b4',
            fontSize: '0.8rem',
          }}
        >
          <span>集美大学 · 数据科学与大数据技术</span>
          <Box component="span" aria-hidden="true" sx={{ color: 'rgba(143, 164, 184, 0.35)' }}>·</Box>
          <span>OmniStream AI 产品实习</span>
          <Box component="span" aria-hidden="true" sx={{ color: 'rgba(143, 164, 184, 0.35)' }}>·</Box>
          <span>需求拆解与交互落地</span>
        </Box>
      </Box>
    </Box>
  );
}

export default Hero;
