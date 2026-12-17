import { useState } from 'react';
import { Box, Container, Typography, Button } from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import EmailIcon from '@mui/icons-material/Email';
import CheckIcon from '@mui/icons-material/Check';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import PhoneIcon from '@mui/icons-material/Phone';
import { githubUser } from '../data/repos';

interface ContactProps {
  onOpenResume: () => void;
}

function Contact({ onOpenResume }: ContactProps): JSX.Element {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(githubUser.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = githubUser.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <Box component="section" id="contact" sx={{ py: { xs: 5, md: 8 }, textAlign: 'center' }}>
      <Container maxWidth="sm">
        <Box className="scroll-title-left">
          <Typography variant="h2" sx={{ fontSize: { xs: '1.6rem', md: '2rem' }, fontWeight: 700, mb: 1 }}>
            联系我
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 420, mx: 'auto', mb: 4, fontSize: '0.9rem', lineHeight: 1.75 }}>
            {githubUser.jobTarget} · 欢迎交流产品岗位或项目细节
          </Typography>
          <Box
            className="scroll-elastic"
            sx={{
              p: { xs: 3, md: 4 },
              borderRadius: 3,
              border: '1px solid #2b3035',
              background: 'rgba(14, 16, 18, 0.92)',
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
            }}
          >
            <Button
              variant="contained"
              size="large"
              fullWidth
              startIcon={<PictureAsPdfIcon />}
              onClick={onOpenResume}
              sx={{
                py: 1.6,
                minHeight: 48,
                fontSize: '0.95rem',
                fontWeight: 700,
                fontFamily: 'inherit',
                bgcolor: '#a8becf',
                color: '#0a0a0a',
                borderRadius: '8px',
                boxShadow: 'none',
                '&:hover': { bgcolor: '#c2d4e2', boxShadow: 'none' },
              }}
            >
              预览与下载简历
            </Button>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                gap: 1.5,
              }}
            >
              <Button
                variant="outlined"
                size="large"
                fullWidth
                startIcon={copied ? <CheckIcon /> : <EmailIcon />}
                onClick={handleCopyEmail}
                sx={{
                  py: 1.3,
                  minHeight: 44,
                  fontSize: '0.82rem',
                  fontWeight: 500,
                  borderColor: copied ? 'rgba(62,207,142,0.5)' : 'rgba(143,164,184,0.2)',
                  color: copied ? '#3ecf8e' : 'text.primary',
                  borderRadius: '8px',
                  fontFamily: '"SF Mono", "Fira Code", monospace',
                  '&:hover': {
                    borderColor: copied ? '#3ecf8e' : '#a8becf',
                    bgcolor: 'rgba(143,164,184,0.06)',
                  },
                }}
              >
                {copied ? '邮箱已复制' : githubUser.email}
              </Button>
              <Button
                variant="outlined"
                size="large"
                fullWidth
                startIcon={<PhoneIcon />}
                href={`tel:${githubUser.phone}`}
                sx={{
                  py: 1.3,
                  minHeight: 44,
                  fontSize: '0.84rem',
                  fontWeight: 500,
                  color: 'text.primary',
                  borderColor: 'rgba(143,164,184,0.2)',
                  borderRadius: '8px',
                  fontFamily: '"SF Mono", "Fira Code", monospace',
                  '&:hover': {
                    borderColor: '#a8becf',
                    bgcolor: 'rgba(143,164,184,0.06)',
                  },
                }}
              >
                {githubUser.phone}
              </Button>
            </Box>
            <Button
              variant="outlined"
              size="large"
              fullWidth
              startIcon={<GitHubIcon />}
              href={githubUser.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                py: 1.3,
                minHeight: 44,
                fontSize: '0.82rem',
                fontWeight: 500,
                borderColor: 'rgba(143,164,184,0.16)',
                color: '#bdb8ae',
                borderRadius: '8px',
                fontFamily: '"SF Mono", "Fira Code", monospace',
                '&:hover': {
                  borderColor: '#a8becf',
                  color: '#eef2f6',
                  bgcolor: 'rgba(143,164,184,0.06)',
                },
              }}
            >
              {githubUser.githubUrl}
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default Contact;
