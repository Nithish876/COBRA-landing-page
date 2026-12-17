import React from 'react';
import {
  InstagramIcon,
  FacebookIcon,
  YouTubeIcon,
  WhatsAppIcon,
  TelegramIcon,
  XTwitterIcon,
  SocialButton,
} from './SocialIcons';
import { useNavStore } from '../../stores/useNavStore';
import type { PageType } from '../../types';

export const Footer: React.FC = () => {
  const currentPage = useNavStore((state) => state.currentPage);
  const setCurrentPage = useNavStore((state) => state.setCurrentPage);

  const handleLegalNav = (e: React.MouseEvent, page: PageType) => {
    e.preventDefault();
    setCurrentPage(page);
  };

  return (
    <footer className="site-footer-attached" id="site-footer">
      {/* Left: Follow us and Social Icons */}
      <div className="footer-left-group">
        <span className="footer-follow-label">
          Follow us
        </span>
        <div className="footer-social-icons">
          <SocialButton name="Instagram" href="https://www.instagram.com/cobra.techknowledgy/" icon={<InstagramIcon />} />
          <SocialButton name="Facebook" href="https://www.facebook.com/share/1EQ5gaDhkb/" icon={<FacebookIcon />} />
          <SocialButton name="YouTube" href="https://www.youtube.com/@cobratechknowledgy" icon={<YouTubeIcon />} />
          <SocialButton name="WhatsApp" href="https://whatsapp.com/channel/0029VbBfu4c8V0tqQdsSZH3m" icon={<WhatsAppIcon />} />
          <SocialButton name="Telegram" href="https://t.me/cobrainfotech" icon={<TelegramIcon />} />
          <SocialButton name="X" href="https://x.com/cobrarealtech" icon={<XTwitterIcon />} />
        </div>
      </div>

      {/* Right: Legal links & Copyright notice */}
      <div className="footer-right-group">
        <nav className="footer-legal-links" aria-label="Legal and account links">
          <a
            href="/elno-privacy"
            onClick={(e) => handleLegalNav(e, 'elno-privacy')}
            className={`footer-legal-link ${currentPage === 'elno-privacy' || currentPage === 'privacy-policy' ? 'is-active' : ''}`}
          >
            <span className="footer-legal-brand">ELDIDI NOTE</span>
            <span className="footer-legal-title">Privacy Policy</span>
          </a>
          <span className="footer-legal-sep" aria-hidden="true">•</span>
          <a
            href="/elno-t&c"
            onClick={(e) => handleLegalNav(e, 'elno-t&c')}
            className={`footer-legal-link ${currentPage === 'elno-t&c' || currentPage === 'elnoo-t&c' || currentPage === 'terms-and-conditions' ? 'is-active' : ''}`}
          >
            <span className="footer-legal-brand">ELDIDI NOTE</span>
            <span className="footer-legal-title">Terms &amp; Conditions</span>
          </a>
          <span className="footer-legal-sep" aria-hidden="true">•</span>
          <a
            href="/elno-account-deletion"
            onClick={(e) => handleLegalNav(e, 'elno-account-deletion')}
            className={`footer-legal-link is-active`}
          >
            <span className="footer-legal-brand">COBRA</span>
            <span className="footer-legal-title">Delete Account</span>
          </a>
        </nav>

        <div className="footer-copyright-text">
          © 2026 COBRA. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
