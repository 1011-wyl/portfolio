import { Box, Container, Typography } from '@mui/material';
import { githubUser } from '../data/repos';

function Footer(): JSX.Element {
  return (
    <Box component="footer" sx={{ py: 4, borderTop: '1px solid rgba(143,164,184,0.1)' }}>
      <Container
        maxWidth="md"
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1.5,
        }}
      >
        <Typography variant="caption" sx={{ color: 'rgba(232,224,208,0.45)', fontSize: '0.78rem' }}>
          &copy; {new Date().getFullYear()} {githubUser.displayName} · AI 产品经理作品集
        </Typography>
        <Typography
          component="a"
          href="#hero"
          sx={{
            color: '#9aa7b4',
            fontSize: '0.78rem',
            textDecoration: 'none',
            '&:hover': { color: '#eef2f6', textDecoration: 'underline', textUnderlineOffset: '0.3em' },
          }}
        >
          返回顶部
        </Typography>
      </Container>
    </Box>
  );
}

export default Footer;
