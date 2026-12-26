import { Box, Button, IconButton, Modal, Typography } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

function ResumeModal({ open, onClose }: ResumeModalProps): JSX.Element {
  const resumePreviews = ['resume-preview.png', 'resume-preview-2.png'].map(
    (file) => `${import.meta.env.BASE_URL}${file}?v=1226`,
  );
  const resumePdfUrl = `${import.meta.env.BASE_URL}resume.pdf?v=1226`;
  const isIOS = typeof navigator !== 'undefined' && /iPad|iPhone|iPod/.test(navigator.userAgent);

  const handleDownload = async () => {
    if (isIOS) {
      window.open(resumePdfUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    try {
      const res = await fetch(resumePdfUrl);
      if (!res.ok || !res.headers.get('content-type')?.includes('application/pdf')) {
        throw new Error('Resume unavailable');
      }
      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = '吴焰玲-2027届AI产品经理-校招简历.pdf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(blobUrl);
    } catch {
      window.open(resumePdfUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="resume-preview-title"
      sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', p: { xs: 1.5, sm: 2 } }}
    >
      <Box
        sx={{
          position: 'relative',
          width: '94vw',
          maxWidth: 840,
          height: { xs: '88dvh', sm: '91dvh' },
          backgroundColor: '#111316',
          borderRadius: 3,
          border: '1px solid rgba(143,164,184,0.18)',
          outline: 0,
          boxShadow: '0 24px 64px rgba(0,0,0,0.75)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            px: 2.5,
            py: 1.25,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(143,164,184,0.12)',
            flexShrink: 0,
            backgroundColor: '#171a1e',
          }}
        >
          <Typography id="resume-preview-title" sx={{ fontSize: '0.9rem', fontWeight: 600, color: '#e8e0d0' }}>
            AI 产品经理简历 · 共 2 页
          </Typography>
          <IconButton
            aria-label="关闭简历预览"
            onClick={onClose}
            size="small"
            sx={{ color: 'rgba(255,255,255,0.65)', '&:hover': { color: '#fff' } }}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>
        <Box sx={{ flex: 1, minHeight: 0, overflowY: 'auto', backgroundColor: '#e9e9e9', p: { xs: 1, sm: 1.5 } }}>
          {resumePreviews.map((src, index) => (
            <Box
              component="img"
              key={src}
              src={src}
              alt={`吴焰玲 AI 产品经理简历第 ${index + 1} 页`}
              sx={{ width: '100%', height: 'auto', display: 'block', mb: index === 0 ? 1.5 : 0, borderRadius: 1 }}
            />
          ))}
        </Box>
        <Box
          sx={{
            px: 2.5,
            py: 1.25,
            borderTop: '1px solid rgba(143,164,184,0.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
            flexShrink: 0,
            backgroundColor: '#171a1e',
          }}
        >
          <Typography component="a" href={resumePdfUrl} target="_blank" rel="noreferrer" sx={{ fontSize: '0.8rem', color: '#bcd5f1', textDecoration:'underline' }}>
            打开 PDF 原件
          </Typography>
          <Button
            variant="contained"
            size="small"
            startIcon={<PictureAsPdfIcon />}
            onClick={handleDownload}
            sx={{
              fontSize: '0.8rem',
              fontWeight: 600,
              fontFamily: 'inherit',
              background: '#a8becf',
              color: '#0a0a0a',
              borderRadius: '8px',
              textTransform: 'none',
              px: 2.2,
              minHeight: 38,
              boxShadow: 'none',
              '&:hover': { background: '#c2d4e2', boxShadow: 'none' },
            }}
          >
            下载 PDF 简历
          </Button>
        </Box>
      </Box>
    </Modal>
  );
}

export default ResumeModal;
