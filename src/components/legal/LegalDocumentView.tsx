import React from 'react';
import type { LegalBlock } from '../../data/legalDocuments';
import { useNavStore } from '../../stores/useNavStore';
import type { PageType } from '../../types';

interface LegalSectionGroup {
  id: string;
  heading: string;
  blocks: LegalBlock[];
}

interface LegalDocumentViewProps {
  id: string;
  pillTitle: string;
  iconSrc: string;
  iconAlt: string;
  headlinePrimary: string;
  headlineAccent: string;
  blocks: LegalBlock[];
  finalCardTitle?: string;
  finalBannerText: string;
  relatedLinks?: Array<{
    label: string;
    page: PageType;
    href: string;
    description: string;
  }>;
}

/**
 * Splits flat LegalBlock[] into intro metadata/paragraphs and numbered top-level sections
 * (keeping dotted subsections like 3.1 or 8.1 grouped inside their parent section).
 */
function groupLegalBlocks(blocks: LegalBlock[]) {
  const metas: Array<{ label: string; value: string }> = [];
  const introParagraphs: Array<{ text: string; bold?: boolean }> = [];
  const sections: LegalSectionGroup[] = [];

  let currentSection: LegalSectionGroup | null = null;
  let foundFirstSection = false;

  for (const block of blocks) {
    if (block.type === 'title') {
      continue;
    }

    if (block.type === 'meta' && !foundFirstSection) {
      metas.push({ label: block.label, value: block.value });
      continue;
    }

    if (block.type === 'heading') {
      const isTopLevel = /^\d+\.\s/.test(block.text) || block.text === 'Final Acknowledgement';
      if (isTopLevel) {
        foundFirstSection = true;
        const slug = block.text
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '');
        currentSection = {
          id: `legal-sec-${slug}`,
          heading: block.text,
          blocks: [],
        };
        sections.push(currentSection);
        continue;
      }
    }

    if (!foundFirstSection) {
      if (block.type === 'paragraph') {
        introParagraphs.push({ text: block.text, bold: block.bold });
      }
    } else if (currentSection) {
      currentSection.blocks.push(block);
    }
  }

  return { metas, introParagraphs, sections };
}

function renderInlineText(text: string): React.ReactNode {
  const email = 'contact@cobra.zone';
  if (!text.includes(email)) return text;

  const parts = text.split(email);
  return parts.map((part, idx) => (
    <React.Fragment key={idx}>
      {part}
      {idx < parts.length - 1 && (
        <a href={`mailto:${email}`} className="legal-inline-link">
          {email}
        </a>
      )}
    </React.Fragment>
  ));
}

export const LegalDocumentView: React.FC<LegalDocumentViewProps> = ({
  id,
  pillTitle,
  iconSrc,
  iconAlt,
  headlinePrimary,
  headlineAccent,
  blocks,
  finalBannerText,
  relatedLinks = [],
}) => {
  const setCurrentPage = useNavStore((state) => state.setCurrentPage);
  const { metas, introParagraphs, sections } = React.useMemo(
    () => groupLegalBlocks(blocks),
    [blocks],
  );

  const regularSections = sections.slice(0, -1);
  const closingSection = sections[sections.length - 1] || null;

  const handleRouteClick = (e: React.MouseEvent, page: PageType) => {
    e.preventDefault();
    setCurrentPage(page);
  };

  const renderBlock = (block: LegalBlock, idx: number, isDark = false) => {
    switch (block.type) {
      case 'heading':
        return (
          <h4 key={idx} className={isDark ? 'legal-subhead-dark' : 'legal-subhead'}>
            {block.text}
          </h4>
        );
      case 'paragraph':
        return (
          <p
            key={idx}
            className={`${isDark ? 'legal-para-dark' : 'legal-para'} ${block.bold ? 'is-bold' : ''}`}
          >
            {renderInlineText(block.text)}
          </p>
        );
      case 'meta':
        return (
          <div key={idx} className={isDark ? 'legal-meta-row-dark' : 'legal-meta-row'}>
            <strong>{block.label}</strong> <span>{renderInlineText(block.value)}</span>
          </div>
        );
      case 'bullets':
        return (
          <ul key={idx} className={isDark ? 'legal-bullet-list-dark' : 'legal-bullet-list'}>
            {block.items.map((item, itemIdx) => (
              <li key={itemIdx}>
                <span className="legal-bullet-diamond">◆</span>
                <span>{renderInlineText(item)}</span>
              </li>
            ))}
          </ul>
        );
      default:
        return null;
    }
  };

  return (
    <div className="legal-page-wrapper" id={id}>
      <div className="legal-inner-container">
        {/* Top Centered Icon & Pill Title */}
        <div className="privacy-top-badge-group">
          <div className="privacy-icon-box">
            <img
              src={iconSrc}
              alt={iconAlt}
              style={{ width: '42px', height: '42px', display: 'block' }}
            />
          </div>
          <div className="privacy-pill-title">{pillTitle}</div>
        </div>

        {/* Intro Foundation White Card */}
        <div className="privacy-foundation-card legal-intro-card">
          <h1 className="privacy-foundation-title">
            {headlinePrimary} <span className="text-red">{headlineAccent}</span>
          </h1>

          {metas.length > 0 && (
            <div className="legal-meta-badges">
              {metas.map((m, idx) => (
                <div key={idx} className="legal-meta-pill">
                  <span className="legal-meta-label">{m.label}</span>
                  <span className="legal-meta-value">{m.value}</span>
                </div>
              ))}
            </div>
          )}

          <div className="legal-intro-paragraphs">
            {introParagraphs.map((p, idx) => (
              <p
                key={idx}
                className={`privacy-foundation-text ${p.bold ? 'legal-principle-callout' : ''}`}
                style={{ marginBottom: idx === introParagraphs.length - 1 ? 0 : '12px' }}
              >
                {p.text}
              </p>
            ))}
          </div>

          {relatedLinks.length > 0 && (
            <div className="legal-quick-links-bar">
              {relatedLinks.map((link) => (
                <a
                  key={link.page}
                  href={link.href}
                  onClick={(e) => handleRouteClick(e, link.page)}
                  className="legal-quick-link-chip"
                >
                  <span className="legal-quick-link-title">{link.label}</span>
                  <span className="legal-quick-link-desc">{link.description}</span>
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Numbered Document Sections */}
        <div className="legal-sections-stack">
          {regularSections.map((section) => (
            <section key={section.id} id={section.id} className="legal-section-card">
              <h2 className="legal-section-heading">{section.heading}</h2>
              <div className="legal-section-body">
                {section.blocks.map((block, bIdx) => renderBlock(block, bIdx))}
              </div>
            </section>
          ))}
        </div>

        {/* Closing Commitment / Final Acknowledgement Navy Card */}
        {closingSection && (
          <section id={closingSection.id} className="security-navy-card legal-closing-card">
            <div className="security-navy-content">
              <h2 className="security-navy-title" style={{ marginBottom: '20px' }}>
                {closingSection.heading}
              </h2>
              <div className="legal-closing-body">
                {closingSection.blocks.map((block, bIdx) => renderBlock(block, bIdx, true))}
              </div>
            </div>
            <div className="security-navy-banner-red">{finalBannerText}</div>
          </section>
        )}
      </div>
    </div>
  );
};

export default LegalDocumentView;
