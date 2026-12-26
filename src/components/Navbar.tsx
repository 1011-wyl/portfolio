import { useState } from 'react';
import { Box, Button, Drawer, IconButton, Typography } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import PictureAsPdfOutlinedIcon from '@mui/icons-material/PictureAsPdfOutlined';
import { githubUser } from '../data/repos';

interface NavbarProps {
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { label: '实习经历', href: '#timeline' },
  { label: '项目展示', href: '#projects' },
  { label: '工作流', href: '#workflow' },
  { label: '文档书架', href: '#documents' },
  { label: '个人优势', href: '#about' },
  { label: '项目问答', href: '#ai-chat' },
  { label: '联系我', href: '#contact' },
];

function Navbar({ onOpenResume }: NavbarProps): JSX.Element {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <Box
        component="header"
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: 40,
          height: 60,
          px: { xs: '18px', sm: '28px', lg: 'max(6%, (100% - 1160px) / 2)' },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: { xs: 2, md: 4 },
          backgroundColor: 'rgba(9, 14, 21, 0.9)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          borderBottom: '1px solid rgba(143, 164, 184, 0.12)',
        }}
      >
        {/* Zone 1: Brand Title */}
        <Typography
          component="a"
          href="#hero"
          sx={{
            color: '#eef2f6',
            fontWeight: 700,
            fontSize: '1.02rem',
            letterSpacing: '0.04em',
            textDecoration: 'none',
            whiteSpace: 'nowrap',
            flexShrink: 0,
            '&:focus-visible': { outline: '2px solid #b7cddd', outlineOffset: 4, borderRadius: 1 },
          }}
        >
          {githubUser.displayName}
        </Typography>

        {/* Zone 2: Clean Text Navigation Links */}
        <Box
          component="nav"
          aria-label="页面主导航"
          sx={{
            display: { xs: 'none', md: 'flex' },
            alignItems: 'center',
            gap: { md: 2.2, lg: 3.6 },
          }}
        >
          {NAV_LINKS.map((link) => (
            <Typography
              key={link.href}
              component="a"
              href={link.href}
              sx={{
                color: '#c1cddd',
                fontSize: '0.875rem',
                fontWeight: 500,
                textDecoration: 'none',
                whiteSpace: 'nowrap',
                flexShrink: 0,
                py: 0.5,
                transition: 'color 0.18s ease',
                '&:hover': {
                  color: '#eef2f6',
                  textDecoration: 'underline',
                  textUnderlineOffset: '0.35em',
                },
                '&:focus-visible': { outline: '2px solid #b7cddd', outlineOffset: 4, borderRadius: 1 },
              }}
            >
              {link.label}
            </Typography>
          ))}
        </Box>

        {/* Zone 3: Single Primary Action (+ Mobile Menu Trigger) */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexShrink: 0 }}>
          <Button
            variant="contained"
            size="small"
            startIcon={<PictureAsPdfOutlinedIcon sx={{ fontSize: 16 }} />}
            onClick={onOpenResume}
            sx={{
              px: 2,
              minHeight: 36,
              fontSize: '0.8rem',
              fontWeight: 600,
              fontFamily: 'inherit',
              whiteSpace: 'nowrap',
              flexShrink: 0,
              bgcolor: '#a5cef9',
              color: '#0a0a0a',
              borderRadius: '8px',
              boxShadow: 'none',
              '&:hover': { bgcolor: '#c2d4e2', boxShadow: 'none' },
              '&:focus-visible': { outline: '2px solid #b7cddd', outlineOffset: 3 },
            }}
          >
            预览简历
          </Button>
          <IconButton
            aria-label="打开导航菜单"
            onClick={() => setDrawerOpen(true)}
            sx={{
              display: { xs: 'inline-flex', md: 'none' },
              color: '#d4cfc6',
              width: 40,
              height: 40,
            }}
          >
            <MenuIcon fontSize="small" />
          </IconButton>
        </Box>
      </Box>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        slotProps={{
          paper: {
            sx: {
              width: 240,
              bgcolor: '#111316',
              borderLeft: '1px solid rgba(143, 164, 184, 0.14)',
              p: 2.5,
              display: 'flex',
              flexDirection: 'column',
              gap: 1,
            },
          },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
          <Typography sx={{ fontWeight: 700, color: '#eef2f6', fontSize: '0.95rem' }}>
            {githubUser.displayName}
          </Typography>
          <IconButton
            aria-label="关闭导航菜单"
            onClick={() => setDrawerOpen(false)}
            size="small"
            sx={{ color: '#a4b2be' }}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>
        {NAV_LINKS.map((link) => (
          <Typography
            key={link.href}
            component="a"
            href={link.href}
            onClick={() => setDrawerOpen(false)}
            sx={{
              display: 'flex',
              alignItems: 'center',
              minHeight: 44,
              px: 1.5,
              borderRadius: 1.5,
              color: '#d4cfc6',
              fontSize: '0.92rem',
              textDecoration: 'none',
              '&:hover': { bgcolor: 'rgba(143, 164, 184, 0.08)', color: '#eef2f6' },
            }}
          >
            {link.label}
          </Typography>
        ))}
      </Drawer>
    </>
  );
}

export default Navbar;
