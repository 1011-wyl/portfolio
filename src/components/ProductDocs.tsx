import { useState, type CSSProperties } from 'react';
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import DownloadOutlinedIcon from '@mui/icons-material/DownloadOutlined';
import LaunchIcon from '@mui/icons-material/Launch';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import UndoIcon from '@mui/icons-material/Undo';
import { productDocuments, type DocumentCategory, type ProductDocumentItem } from '../data/documents';
import './ProductDocs.css';

type FilterType = 'all' | DocumentCategory;

const FILTER_OPTIONS: { value: FilterType; label: string }[] = [
  { value: 'all', label: '全部文档' },
  { value: 'prd', label: 'PRD 文档' },
  { value: 'research', label: '竞品调研' },
];

function ProductDocs(): JSX.Element {
  const [filter, setFilter] = useState<FilterType>('all');
  const [extractedId, setExtractedId] = useState<string | null>(productDocuments[0].id);
  const [readerOpen, setReaderOpen] = useState(false);

  const activeDoc: ProductDocumentItem | null =
    extractedId ? productDocuments.find((doc) => doc.id === extractedId) ?? null : null;

  const relatedDoc = activeDoc?.relatedDocId
    ? productDocuments.find((doc) => doc.id === activeDoc.relatedDocId)
    : undefined;

  const handleFilterChange = (nextFilter: FilterType) => {
    setFilter(nextFilter);
    if (nextFilter === 'all') return;
    if (!activeDoc || activeDoc.category !== nextFilter) {
      const firstMatch = productDocuments.find((doc) => doc.category === nextFilter);
      if (firstMatch) setExtractedId(firstMatch.id);
    }
  };

  const handleBookClick = (doc: ProductDocumentItem) => {
    if (filter !== 'all' && doc.category !== filter) {
      setFilter('all');
    }
    setExtractedId((current) => (current === doc.id ? null : doc.id));
  };

  const handleDownload = async (doc: ProductDocumentItem) => {
    try {
      const res = await fetch(doc.url);
      if (!res.ok) throw new Error('PDF unavailable');
      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = doc.fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(blobUrl);
    } catch {
      window.open(doc.url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section id="documents" className="docs-shelf-section" aria-labelledby="documents-heading">
      <div className="docs-shelf-top">
        <div>
          <h2 id="documents-heading">产品文档与竞品调研</h2>
          <p className="docs-shelf-subtitle">选择书脊查看摘要，打开或下载完整 PDF。</p>
        </div>

        <div className="docs-filter-bar" role="group" aria-label="文档类别筛选">
          {FILTER_OPTIONS.map((option) => {
            const count =
              option.value === 'all'
                ? productDocuments.length
                : productDocuments.filter((doc) => doc.category === option.value).length;
            const isActive = filter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                className={`docs-filter-btn${isActive ? ' is-active' : ''}`}
                aria-pressed={isActive}
                onClick={() => handleFilterChange(option.value)}
              >
                {option.label}
                <span>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mobile-docs">
        {productDocuments.filter(doc => filter === 'all' || doc.category === filter).map(doc => (
          <article key={doc.id}>
            <h3>{doc.title}</h3><p>{doc.summary}</p>
            <a href={doc.url} target="_blank" rel="noreferrer">打开 PDF ↗</a>
            <a href={doc.url} download={doc.fileName}>下载 · {doc.fileSize}</a>
          </article>
        ))}
      </div>
      <div className="docs-stage">
        {/* Left: Bookshelf with Spines Side-by-Side */}
        <div className="shelf-bay">
          <div className="shelf-bay-meta">
            <span>文档书架 · 共 {productDocuments.length} 卷</span>
            <span>{activeDoc ? `已抽出：${activeDoc.volumeCode}` : '未抽出文档'}</span>
          </div>

          <div className="shelf-row-wrap">
            <div className="shelf-books" role="tablist" aria-label="产品文档书架">
              <div className="shelf-bookend" aria-hidden="true" />
              {productDocuments.map((doc) => {
                const isExtracted = doc.id === extractedId;
                const isDimmed = filter !== 'all' && doc.category !== filter && !isExtracted;
                const style = {
                  '--book-thickness': `${doc.thicknessPx}px`,
                  '--book-height': `${doc.heightPx}px`,
                  '--book-spine': doc.spineColor,
                } as CSSProperties;

                return (
                  <button
                    key={doc.id}
                    type="button"
                    role="tab"
                    aria-selected={isExtracted}
                    aria-label={`${doc.title}（${doc.categoryLabel}，${doc.fileSize}）`}
                    className={`shelf-book${isExtracted ? ' is-extracted' : ''}${isDimmed ? ' is-dimmed' : ''}`}
                    style={style}
                    onClick={() => handleBookClick(doc)}
                  >
                    <span className="shelf-book-top-edge" aria-hidden="true" />
                    <span className="shelf-book-pages" aria-hidden="true" />
                    <span className="shelf-book-spine">
                      <span className="shelf-book-cat">{doc.category === 'research' ? '调研' : 'PRD'}</span>
                      <span className="shelf-book-title">{doc.spineTitle}</span>
                      <span className="shelf-book-index">{doc.volumeCode}</span>
                    </span>
                  </button>
                );
              })}
              <div className="shelf-bookend" aria-hidden="true" />
            </div>
            <div className="shelf-plank" aria-hidden="true" />
          </div>

          <p className="shelf-bay-hint">
            悬停书脊可轻拉预览，点击即可抽出或放回书架
          </p>
        </div>

        {/* Right: Pulled-Out Book Cover & Reading Desk */}
        <div className="book-desk" role="tabpanel" aria-live="polite">
          {activeDoc ? (
            <div className="book-desk-content">
              <div className="extracted-cover-wrap">
                <button
                  type="button"
                  className="extracted-cover"
                  style={{ '--cover-bg': activeDoc.coverTint } as CSSProperties}
                  aria-label={`翻开阅读 ${activeDoc.title}`}
                  onClick={() => setReaderOpen(true)}
                >
                  <span className="extracted-cover-kicker">{activeDoc.categoryLabel}</span>
                  <h3 className="extracted-cover-title">{activeDoc.title}</h3>
                  <span className="extracted-cover-footer">
                    Vol.{activeDoc.volumeCode} · {activeDoc.fileSize}
                  </span>
                </button>
                <Button
                  size="small"
                  startIcon={<UndoIcon sx={{ fontSize: 15 }} />}
                  onClick={() => setExtractedId(null)}
                  sx={{
                    minHeight: 36,
                    px: 1.4,
                    fontSize: '0.78rem',
                    fontFamily: 'inherit',
                    color: '#9aa7b4',
                    '&:hover': { color: '#eef2f6', bgcolor: 'rgba(143,164,184,0.08)' },
                  }}
                >
                  放回书架
                </Button>
              </div>

              <div className="book-desk-info">
                <div className="book-desk-meta">
                  <span>{activeDoc.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeDoc.projectName}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeDoc.fileSize}</span>
                </div>
                <h3 className="book-desk-title">{activeDoc.title}</h3>
                <p className="book-desk-summary">{activeDoc.summary}</p>

                <p className="book-desk-list-label">重点拆解</p>
                <ul className="book-desk-highlights">
                  {activeDoc.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <div className="book-desk-actions">
                  <Button
                    variant="contained"
                    startIcon={<MenuBookOutlinedIcon sx={{ fontSize: 17 }} />}
                    onClick={() => setReaderOpen(true)}
                    sx={{
                      minHeight: 42,
                      px: 2.2,
                      fontSize: '0.84rem',
                      fontWeight: 600,
                      fontFamily: 'inherit',
                      bgcolor: '#a8becf',
                      color: '#0a0a0a',
                      borderRadius: '8px',
                      boxShadow: 'none',
                      whiteSpace: 'nowrap',
                      '&:hover': { bgcolor: '#c2d4e2', boxShadow: 'none' },
                    }}
                  >
                    翻开阅读 PDF
                  </Button>
                  <Button
                    variant="outlined"
                    startIcon={<DownloadOutlinedIcon sx={{ fontSize: 17 }} />}
                    onClick={() => handleDownload(activeDoc)}
                    sx={{
                      minHeight: 42,
                      px: 1.8,
                      fontSize: '0.82rem',
                      fontFamily: 'inherit',
                      color: '#d4cfc6',
                      borderColor: 'rgba(143,164,184,0.24)',
                      borderRadius: '8px',
                      whiteSpace: 'nowrap',
                      '&:hover': { borderColor: '#a8becf', color: '#fff', bgcolor: 'rgba(143,164,184,0.08)' },
                    }}
                  >
                    下载文档
                  </Button>
                  {activeDoc.demoUrl && (
                    <Button
                      component="a"
                      href={activeDoc.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      endIcon={<LaunchIcon sx={{ fontSize: 15 }} />}
                      sx={{
                        minHeight: 42,
                        px: 1.6,
                        fontSize: '0.82rem',
                        fontFamily: 'inherit',
                        color: '#a8bfd2',
                        border: '1px solid rgba(168,191,210,0.26)',
                        borderRadius: '8px',
                        whiteSpace: 'nowrap',
                        '&:hover': { borderColor: '#a8bfd2', bgcolor: 'rgba(168,191,210,0.08)' },
                      }}
                    >
                      体验演示
                    </Button>
                  )}
                  {relatedDoc && (
                    <Button
                      startIcon={<SwapHorizIcon sx={{ fontSize: 16 }} />}
                      onClick={() => handleBookClick(relatedDoc)}
                      sx={{
                        minHeight: 42,
                        px: 1.6,
                        fontSize: '0.82rem',
                        fontFamily: 'inherit',
                        color: '#d4cfc6',
                        border: '1px solid rgba(143,164,184,0.2)',
                        borderRadius: '8px',
                        whiteSpace: 'nowrap',
                        '&:hover': { borderColor: '#a8becf', bgcolor: 'rgba(143,164,184,0.08)' },
                      }}
                    >
                      抽出{relatedDoc.categoryLabel}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="book-desk-empty">
              <MenuBookOutlinedIcon sx={{ fontSize: 32, color: '#6b7785' }} />
              <Typography sx={{ fontSize: '1rem', fontWeight: 600, color: '#d4cfc6' }}>
                书架上共有 {productDocuments.length} 份产品与调研文档
              </Typography>
              <Typography sx={{ fontSize: '0.86rem', color: '#8f9ba7', maxWidth: 320 }}>
                请点击左侧任意一本书脊，将它从书架中抽出以查看封面、核心摘要或翻开阅读 PDF。
              </Typography>
            </div>
          )}
        </div>
      </div>

      {/* On-demand Distraction-free PDF Reader Modal */}
      {activeDoc && (
        <Dialog
          open={readerOpen}
          onClose={() => setReaderOpen(false)}
          aria-labelledby="shelf-reader-title"
          fullWidth
          maxWidth="lg"
          slotProps={{
            paper: {
              sx: {
                bgcolor: '#14171b',
                backgroundImage: 'none',
                border: '1px solid #353c45',
                height: '88vh',
                display: 'flex',
                flexDirection: 'column',
              },
            },
          }}
        >
          <DialogTitle
            id="shelf-reader-title"
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 2,
              py: 1.5,
              px: 2.5,
              borderBottom: '1px solid #2c3138',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1.5, flexWrap: 'wrap' }}>
              <Typography sx={{ fontWeight: 700, fontSize: '1rem', color: '#eef2f6' }}>
                {activeDoc.title}
              </Typography>
              <Typography sx={{ fontSize: '0.8rem', color: '#9aa7b4', fontVariantNumeric: 'tabular-nums' }}>
                {activeDoc.categoryLabel} · {activeDoc.fileSize}
              </Typography>
            </Box>
            <IconButton
              aria-label="关闭阅读器"
              onClick={() => setReaderOpen(false)}
              size="small"
              sx={{ color: '#a4b2be', '&:hover': { color: '#fff' } }}
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          </DialogTitle>
          <DialogContent sx={{ p: 0, flex: 1, minHeight: 0 }}>
            <Box
              component="iframe"
              src={`${activeDoc.url}#view=FitH`}
              title={activeDoc.title}
              sx={{ display: 'block', width: '100%', height: '100%', border: 0, backgroundColor: '#1e2126' }}
            />
          </DialogContent>
          <DialogActions sx={{ px: 2.5, py: 1.25, borderTop: '1px solid #2c3138' }}>
            <Button onClick={() => handleDownload(activeDoc)} startIcon={<DownloadOutlinedIcon />}>
              下载 PDF
            </Button>
            <Button href={activeDoc.url} target="_blank" rel="noopener noreferrer">
              新标签页打开
            </Button>
            <Button onClick={() => setReaderOpen(false)} autoFocus>
              合上文档
            </Button>
          </DialogActions>
        </Dialog>
      )}
    </section>
  );
}

export default ProductDocs;
