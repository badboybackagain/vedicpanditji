import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { BRAND_INFO } from '../../data/vedicPanditData';
import { useI18n } from '../../i18n/useI18n';
import {
  Sparkles,
  PhoneCall,
  Mail,
  MapPin,
  MessageCircle,
  ArrowUpRight,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

export default function Footer() {
  const { navigateTo, openWhatsAppEnquiry } = useApp();
  const { t, lp } = useI18n();

  // Accordion state for mobile view (default Pooja services expanded)
  const [openSections, setOpenSections] = useState({
    poojas: true,
    locations: false,
    cityServices: false
  });

  const toggleSection = (sectionKey) => {
    setOpenSections(prev => ({
      ...prev,
      [sectionKey]: !prev[sectionKey]
    }));
  };

  return (
    <footer
      style={{
        background: '#181A17',
        color: '#E0DDD5',
        paddingTop: '60px',
        borderTop: '1px solid #2D302C',
        fontSize: '14px'
      }}
      className="vp-footer-root"
    >
      <div className="container">
        {/* Main 4-Column Grid */}
        <div className="footer-main-grid">
          
          {/* Col 1: Brand & Contact Overview */}
          <div className="footer-brand-col">
            {/* Elegant Logo Container */}
            <div
              onClick={() => navigateTo('home')}
              className="footer-logo-box"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                marginBottom: '16px',
                cursor: 'pointer',
                background: '#FFFFFF',
                padding: '8px 16px',
                borderRadius: '12px',
                border: '1px solid rgba(197, 154, 63, 0.4)',
                boxShadow: '0 4px 18px rgba(0,0,0,0.3)'
              }}
              title={t('footer.brand-title')}
            >
              <img
                src="/images/vedicpanditji-logo-nav.webp"
                alt={t('footer.logo-alt') || 'VedicPanditji'}
                width="165"
                height="38"
                style={{
                  height: '38px',
                  width: 'auto',
                  maxWidth: '165px',
                  objectFit: 'contain',
                  display: 'block'
                }}
              />
            </div>

            <p style={{ color: '#A09D94', fontSize: '13px', lineHeight: 1.65, marginBottom: '14px', maxWidth: '380px' }}>
              {t('footer.about-blurb')}
            </p>

            {/* Languages Badge */}
            <div style={{ marginBottom: '16px', padding: '5px 12px', background: 'rgba(197, 154, 63, 0.1)', border: '1px solid rgba(197, 154, 63, 0.28)', borderRadius: '20px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Sparkles size={12} color="#D4AF37" />
              <span style={{ fontSize: '11px', color: '#E5C06E', fontWeight: 700, letterSpacing: '0.02em' }}>
                {t('footer.languages')}
              </span>
            </div>

            {/* Mobile Quick Action Buttons (Shown on mobile for instant conversion) */}
            <div className="footer-mobile-cta-row">
              <a
                href={`tel:${BRAND_INFO.phoneClean}`}
                className="footer-mobile-call-btn"
              >
                <PhoneCall size={14} color="var(--accent-gold)" />
                <span>{t('footer.call-helpline')}</span>
              </a>

              <button
                type="button"
                onClick={() => openWhatsAppEnquiry()}
                className="footer-mobile-wa-btn"
              >
                <MessageCircle size={15} />
                <span>WhatsApp</span>
              </button>
            </div>

            {/* Contact Details */}
            <div className="footer-contact-details">
              <a
                href={`tel:${BRAND_INFO.phoneClean}`}
                className="footer-desktop-phone-link"
                style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#FFFFFF', fontWeight: 600, textDecoration: 'none' }}
              >
                <PhoneCall size={14} color="var(--accent-gold)" />
                <span>{BRAND_INFO.phone}{` ${t('footer.helpline')}`}</span>
              </a>
              <a
                href={`mailto:${BRAND_INFO.email}`}
                style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#A09D94', textDecoration: 'none' }}
              >
                <Mail size={14} color="var(--accent-gold)" />
                <span>{BRAND_INFO.email}</span>
              </a>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#A09D94' }}>
                <MapPin size={14} color="var(--accent-gold)" />
                <span>{t('footer.serving-families-across-india')}</span>
              </div>
            </div>

            {/* Desktop WhatsApp Button */}
            <div className="footer-desktop-wa-container">
              <button
                onClick={() => openWhatsAppEnquiry()}
                style={{
                  marginTop: '16px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: '#25D366',
                  color: '#FFFFFF',
                  border: 'none',
                  padding: '9px 18px',
                  borderRadius: '20px',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                <MessageCircle size={14} />
                <span>{t('footer.instant-whatsapp-enquiry')}</span>
              </button>
            </div>
          </div>

          {/* Col 2: Pooja Services */}
          <div className="footer-nav-col">
            <div
              className="footer-accordion-header"
              onClick={() => toggleSection('poojas')}
            >
              <h4 className="footer-heading">
                {t('footer.pooja-services')}
              </h4>
              <span className="footer-accordion-icon">
                {openSections.poojas ? <ChevronUp size={16} color="var(--accent-gold)" /> : <ChevronDown size={16} color="#7E7A72" />}
              </span>
            </div>

            <div className={`footer-accordion-content ${openSections.poojas ? 'open' : ''}`}>
              <ul className="footer-nav-list">
                <li>
                  <a
                    href={lp('/services/griha-pravesh')}
                    onClick={(e) => { e.preventDefault(); navigateTo('service-detail', { serviceId: 'griha-pravesh' }); }}
                    className="footer-nav-link"
                  >
                    {t('footer.griha-pravesh-puja')}
                  </a>
                </li>
                <li>
                  <a
                    href={lp('/services/satyanarayan-puja')}
                    onClick={(e) => { e.preventDefault(); navigateTo('service-detail', { serviceId: 'satyanarayan-puja' }); }}
                    className="footer-nav-link"
                  >
                    {t('footer.satyanarayan-puja-katha')}
                  </a>
                </li>
                <li>
                  <a
                    href={lp('/services/vastu-shanti-puja')}
                    onClick={(e) => { e.preventDefault(); navigateTo('service-detail', { serviceId: 'vastu-shanti-puja' }); }}
                    className="footer-nav-link"
                  >
                    {t('footer.vastu-shanti-puja')}
                  </a>
                </li>
                <li>
                  <a
                    href={lp('/services/rudrabhishek-puja')}
                    onClick={(e) => { e.preventDefault(); navigateTo('service-detail', { serviceId: 'rudrabhishek-puja' }); }}
                    className="footer-nav-link"
                  >
                    {t('footer.rudrabhishek-puja')}
                  </a>
                </li>
                <li>
                  <a
                    href={lp('/services/navagraha-havan')}
                    onClick={(e) => { e.preventDefault(); navigateTo('service-detail', { serviceId: 'navagraha-havan' }); }}
                    className="footer-nav-link"
                  >
                    {t('footer.navgraha-shanti-havan')}
                  </a>
                </li>
                <li>
                  <a
                    href={lp('/services/vivah-marriage')}
                    onClick={(e) => { e.preventDefault(); navigateTo('service-detail', { serviceId: 'vivah-marriage' }); }}
                    className="footer-nav-link"
                  >
                    {t('footer.hindu-wedding')}
                  </a>
                </li>
                <li style={{ marginTop: '4px' }}>
                  <a
                    href={lp('/services')}
                    onClick={(e) => { e.preventDefault(); navigateTo('catalogue'); }}
                    className="footer-nav-link"
                    style={{ color: 'var(--accent-gold)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}
                  >
                    <span>{t('footer.browse-all-ceremonies')}</span>
                    <ArrowUpRight size={13} />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Col 3: Locations */}
          {/* Col 3: Pune & PCMC Locations */}
          <div className="footer-nav-col">
            <div
              className="footer-accordion-header"
              onClick={() => toggleSection('locations')}
            >
              <h4 className="footer-heading">
                {t('footer.pune-pcmc-locations')}
              </h4>
              <span className="footer-accordion-icon">
                {openSections.locations ? <ChevronUp size={16} color="var(--accent-gold)" /> : <ChevronDown size={16} color="#7E7A72" />}
              </span>
            </div>

            <div className={`footer-accordion-content ${openSections.locations ? 'open' : ''}`}>
              <ul className="footer-nav-list">
                <li>
                  <a
                    href={lp('/locations/pandit-in-pune')}
                    onClick={(e) => { e.preventDefault(); navigateTo('location-detail', { slug: 'pandit-in-pune' }); }}
                    className="footer-nav-link"
                    style={{ display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 600, color: '#FFFFFF' }}
                  >
                    <span>{t('footer.pandit-in-pune')}</span>
                    <ArrowUpRight size={12} color="var(--accent-gold)" />
                  </a>
                </li>
                <li>
                  <a
                    href={lp('/locations/pandit-in-pcmc')}
                    onClick={(e) => { e.preventDefault(); navigateTo('location-detail', { slug: 'pandit-in-pcmc' }); }}
                    className="footer-nav-link"
                    style={{ display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 600, color: '#FFFFFF' }}
                  >
                    <span>{t('footer.pandit-in-pcmc')}</span>
                    <ArrowUpRight size={12} color="var(--accent-gold)" />
                  </a>
                </li>
                <li>
                  <a
                    href={lp('/locations/pandit-in-kothrud')}
                    onClick={(e) => { e.preventDefault(); navigateTo('location-detail', { slug: 'pandit-in-kothrud' }); }}
                    className="footer-nav-link"
                  >
                    {t('footer.pandit-in-kothrud')}
                  </a>
                </li>
                <li>
                  <a
                    href={lp('/locations/pandit-in-baner')}
                    onClick={(e) => { e.preventDefault(); navigateTo('location-detail', { slug: 'pandit-in-baner' }); }}
                    className="footer-nav-link"
                  >
                    {t('footer.pandit-in-baner')}
                  </a>
                </li>
                <li>
                  <a
                    href={lp('/locations/pandit-in-hinjawadi')}
                    onClick={(e) => { e.preventDefault(); navigateTo('location-detail', { slug: 'pandit-in-hinjawadi' }); }}
                    className="footer-nav-link"
                  >
                    {t('footer.pandit-in-hinjawadi')}
                  </a>
                </li>
                <li>
                  <a
                    href={lp('/locations/pandit-in-kharadi')}
                    onClick={(e) => { e.preventDefault(); navigateTo('location-detail', { slug: 'pandit-in-kharadi' }); }}
                    className="footer-nav-link"
                  >
                    {t('footer.pandit-in-kharadi')}
                  </a>
                </li>
                <li>
                  <a
                    href={lp('/locations/pandit-in-wakad')}
                    onClick={(e) => { e.preventDefault(); navigateTo('location-detail', { slug: 'pandit-in-wakad' }); }}
                    className="footer-nav-link"
                  >
                    {t('footer.pandit-in-wakad')}
                  </a>
                </li>
                <li>
                  <a
                    href={lp('/locations/pandit-in-pimple-saudagar')}
                    onClick={(e) => { e.preventDefault(); navigateTo('location-detail', { slug: 'pandit-in-pimple-saudagar' }); }}
                    className="footer-nav-link"
                  >
                    {t('footer.pandit-in-pimple-saudagar')}
                  </a>
                </li>
                <li>
                  <a
                    href={lp('/locations/pandit-in-ravet')}
                    onClick={(e) => { e.preventDefault(); navigateTo('location-detail', { slug: 'pandit-in-ravet' }); }}
                    className="footer-nav-link"
                  >
                    {t('footer.pandit-in-ravet')}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Col 4: City-Specific Services */}
          <div className="footer-nav-col">
            <div
              className="footer-accordion-header"
              onClick={() => toggleSection('cityServices')}
            >
              <h4 className="footer-heading">
                {t('footer.city-specific-services')}
              </h4>
              <span className="footer-accordion-icon">
                {openSections.cityServices ? <ChevronUp size={16} color="var(--accent-gold)" /> : <ChevronDown size={16} color="#7E7A72" />}
              </span>
            </div>

            <div className={`footer-accordion-content ${openSections.cityServices ? 'open' : ''}`}>
              <ul className="footer-nav-list">
                <li>
                  <a
                    href={lp('/services/north-indian-pandit-in-pune')}
                    onClick={(e) => { e.preventDefault(); navigateTo('seo-landing', { slug: 'north-indian-pandit-in-pune' }); }}
                    className="footer-nav-link"
                  >
                    {t('footer.north-indian-pandit-pune')}
                  </a>
                </li>
                <li>
                  <a
                    href={lp('/services/north-indian-pandit-in-mumbai')}
                    onClick={(e) => { e.preventDefault(); navigateTo('seo-landing', { slug: 'north-indian-pandit-in-mumbai' }); }}
                    className="footer-nav-link"
                  >
                    {t('footer.north-indian-pandit-mumbai')}
                  </a>
                </li>
                <li>
                  <a
                    href={lp('/services/north-indian-pandit-in-bangalore')}
                    onClick={(e) => { e.preventDefault(); navigateTo('seo-landing', { slug: 'north-indian-pandit-in-bangalore' }); }}
                    className="footer-nav-link"
                  >
                    {t('footer.north-indian-pandit-bangalore')}
                  </a>
                </li>
                <li>
                  <a
                    href={lp('/services/north-indian-pandit-in-hyderabad')}
                    onClick={(e) => { e.preventDefault(); navigateTo('seo-landing', { slug: 'north-indian-pandit-in-hyderabad' }); }}
                    className="footer-nav-link"
                  >
                    {t('footer.north-indian-pandit-hyderabad')}
                  </a>
                </li>
                <li>
                  <a
                    href={lp('/services/north-indian-pandit-in-delhi')}
                    onClick={(e) => { e.preventDefault(); navigateTo('seo-landing', { slug: 'north-indian-pandit-in-delhi' }); }}
                    className="footer-nav-link"
                  >
                    {t('footer.north-indian-pandit-delhi-ncr')}
                  </a>
                </li>
                <li>
                  <a
                    href={lp('/services/north-indian-pandit-in-chennai')}
                    onClick={(e) => { e.preventDefault(); navigateTo('seo-landing', { slug: 'north-indian-pandit-in-chennai' }); }}
                    className="footer-nav-link"
                  >
                    {t('footer.north-indian-pandit-chennai')}
                  </a>
                </li>
                <li>
                  <a
                    href={lp('/services/north-indian-pandit-in-ahmedabad')}
                    onClick={(e) => { e.preventDefault(); navigateTo('seo-landing', { slug: 'north-indian-pandit-in-ahmedabad' }); }}
                    className="footer-nav-link"
                  >
                    {t('footer.north-indian-pandit-ahmedabad')}
                  </a>
                </li>
                <li>
                  <a
                    href={lp('/services/north-indian-pandit-in-kolkata')}
                    onClick={(e) => { e.preventDefault(); navigateTo('seo-landing', { slug: 'north-indian-pandit-in-kolkata' }); }}
                    className="footer-nav-link"
                  >
                    {t('footer.north-indian-pandit-kolkata')}
                  </a>
                </li>
                <li>
                  <a
                    href={lp('/services/trimbakeshwar-kalsarp-puja-nashik')}
                    onClick={(e) => { e.preventDefault(); navigateTo('seo-landing', { slug: 'trimbakeshwar-kalsarp-puja-nashik' }); }}
                    className="footer-nav-link"
                  >
                    {t('footer.trimbakeshwar-nashik')}
                  </a>
                </li>
                <li>
                  <a
                    href={lp('/services/online-e-puja-services')}
                    onClick={(e) => { e.preventDefault(); navigateTo('seo-landing', { slug: 'online-e-puja-services' }); }}
                    className="footer-nav-link"
                  >
                    {t('footer.live-e-puja-worldwide')}
                  </a>
                </li>
              </ul>
            </div>
          </div>

        </div>

        {/* Bottom Horizontal Navigation & Copyright */}
        <div className="footer-bottom-bar">
          <nav aria-label={t('footer.navigation')} className="footer-bottom-links">
            <a
              href={lp('/about-us')}
              onClick={(e) => { e.preventDefault(); navigateTo('about-us'); }}
              className="footer-bottom-link"
            >
              {t('footer.about-us')}
            </a>
            <span className="footer-link-dot">•</span>
            <a
              href={lp('/how-it-works')}
              onClick={(e) => { e.preventDefault(); navigateTo('how-it-works'); }}
              className="footer-bottom-link"
            >
              {t('footer.how-we-work')}
            </a>
            <span className="footer-link-dot">•</span>
            <a
              href={lp('/faqs')}
              onClick={(e) => { e.preventDefault(); navigateTo('faqs'); }}
              className="footer-bottom-link"
            >
              {t('footer.faqs')}
            </a>
            <span className="footer-link-dot">•</span>
            <a
              href={lp('/contact')}
              onClick={(e) => { e.preventDefault(); navigateTo('contact'); }}
              className="footer-bottom-link"
            >
              {t('footer.contact-us')}
            </a>
            <span className="footer-link-dot">•</span>
            <a
              href={lp('/legal')}
              onClick={(e) => { e.preventDefault(); navigateTo('policies'); }}
              className="footer-bottom-link"
            >
              {t('footer.privacy-policy')}
            </a>
            <span className="footer-link-dot">•</span>
            <a
              href={lp('/legal')}
              onClick={(e) => { e.preventDefault(); navigateTo('policies'); }}
              className="footer-bottom-link"
            >
              {t('footer.terms')}
            </a>
            <span className="footer-link-dot">•</span>
            <a
              href={lp('/sitemap')}
              onClick={(e) => { e.preventDefault(); navigateTo('sitemap'); }}
              className="footer-bottom-link gold"
            >
              {t('footer.html-sitemap')}
            </a>
          </nav>

          <div className="footer-copyright-text">
            © {new Date().getFullYear()}{` ${t('footer.copyright')}`}
          </div>

          <div className="footer-designed-by">
            Designed &amp; developed by :{' '}
            <a
              href="https://nirosha.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-nirosha-link"
            >
              Team Nirosha ↗
            </a>
          </div>
        </div>
      </div>

      {/* Scoped CSS for Footer Responsive Behavior */}
      <style>{`
        /* Desktop Default */
        .footer-heading {
          font-family: var(--font-display);
          color: #FFFFFF;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: 0.04em;
          margin: 0;
        }

        .footer-nav-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 10px;
          padding: 0;
          margin: 0;
        }

        .footer-nav-link {
          background: none;
          border: none;
          color: #A09D94;
          padding: 3px 0;
          font-size: 13px;
          cursor: pointer;
          text-align: left;
          text-decoration: none;
          transition: color 0.18s ease;
          display: block;
          width: 100%;
        }

        .footer-nav-link:hover {
          color: #FFFFFF;
        }

        .footer-bottom-bar {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 24px 0 28px;
          font-size: 12.5px;
          color: #7E7A72;
          gap: 12px;
        }

        .footer-bottom-links {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          text-align: center;
          font-size: 12.5px;
        }

        .footer-copyright-text {
          text-align: center;
          color: #7E7A72;
          font-size: 12px;
          line-height: 1.6;
        }

        .footer-designed-by {
          text-align: center;
          color: #A09D94;
          font-size: 12.5px;
          line-height: 1.6;
          margin-top: 2px;
        }

        .footer-nirosha-link {
          color: var(--accent-gold, #E5B869);
          text-decoration: underline;
          text-underline-offset: 3px;
          font-weight: 600;
          transition: color 0.18s ease;
          display: inline-flex;
          align-items: center;
          gap: 2px;
        }

        .footer-nirosha-link:hover {
          color: #FFFFFF;
        }

        .footer-bottom-link {
          cursor: pointer;
          color: #A09D94;
          text-decoration: none;
          transition: color 0.18s ease;
        }

        .footer-bottom-link:hover {
          color: #FFFFFF;
        }

        .footer-bottom-link.gold {
          color: var(--accent-gold);
          font-weight: 600;
        }

        .footer-link-dot {
          color: #4D504B;
          font-size: 11px;
        }

        .footer-contact-details {
          display: flex;
          flex-direction: column;
          gap: 10px;
          font-size: 13px;
        }

        .footer-mobile-cta-row {
          display: none;
        }

        /* Desktop Layout (Width > 768px) */
        @media (min-width: 769px) {
          .footer-main-grid {
            display: grid;
            grid-template-columns: 1.25fr 1fr 1fr 1fr;
            gap: 36px;
            padding-bottom: 36px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          }

          .footer-accordion-icon {
            display: none !important;
          }

          .footer-accordion-header {
            cursor: default !important;
            padding: 0 !important;
            border-top: none !important;
            margin-bottom: 18px !important;
          }

          .footer-accordion-content {
            display: flex !important;
            flex-direction: column;
          }

          .footer-bottom-bar {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            text-align: center;
            padding: 24px 0 28px;
            font-size: 12.5px;
            color: #7E7A72;
            gap: 12px;
          }

          .footer-desktop-wa-container {
            display: block;
          }
        }

        /* Mobile Layout (Width <= 768px) */
        @media (max-width: 768px) {
          .vp-footer-root {
            padding-top: 40px !important;
          }

          .footer-main-grid {
            display: flex !important;
            flex-direction: column !important;
            gap: 0 !important;
            padding-bottom: 16px !important;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          }

          .footer-brand-col {
            padding-bottom: 22px !important;
          }

          .footer-desktop-phone-link {
            display: none !important;
          }

          .footer-desktop-wa-container {
            display: none !important;
          }

          .footer-mobile-cta-row {
            display: grid !important;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
            margin-bottom: 18px;
          }

          .footer-mobile-call-btn {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 6px;
            background: rgba(255, 255, 255, 0.07);
            border: 1px solid rgba(255, 255, 255, 0.18);
            color: #FFFFFF;
            padding: 10px 12px;
            border-radius: 10px;
            font-size: 13px;
            font-weight: 700;
            text-decoration: none;
            min-height: 44px;
            box-sizing: border-box;
          }

          .footer-mobile-call-btn:active {
            background: rgba(255, 255, 255, 0.12);
          }

          .footer-mobile-wa-btn {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 6px;
            background: #25D366;
            border: none;
            color: #FFFFFF;
            padding: 10px 12px;
            border-radius: 10px;
            font-size: 13px;
            font-weight: 700;
            cursor: pointer;
            min-height: 44px;
            box-sizing: border-box;
          }

          .footer-mobile-wa-btn:active {
            background: #1EBE5D;
          }

          .footer-accordion-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 14px 2px !important;
            border-top: 1px solid rgba(255, 255, 255, 0.08) !important;
            cursor: pointer !important;
            user-select: none;
          }

          .footer-accordion-header:active {
            background: rgba(255, 255, 255, 0.02);
          }

          .footer-accordion-content {
            display: none;
            padding: 4px 2px 18px 2px;
            animation: footerFade 0.2s ease-out;
          }

          .footer-accordion-content.open {
            display: block !important;
          }

          .footer-nav-list {
            gap: 8px !important;
          }

          .footer-nav-link {
            padding: 6px 0 !important;
            font-size: 13.5px !important;
            min-height: 36px;
            display: flex;
            align-items: center;
          }

          .footer-bottom-bar {
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            text-align: center !important;
            gap: 12px !important;
            padding: 20px 0 46px !important;
            font-size: 12px;
          }

          .footer-bottom-links {
            gap: 8px 12px !important;
            line-height: 1.8 !important;
            justify-content: center !important;
            text-align: center !important;
          }

          .footer-copyright-text {
            text-align: center !important;
          }

          .footer-link-dot {
            display: none !important;
          }

          .footer-bottom-link {
            display: inline-block;
            background: rgba(255, 255, 255, 0.04);
            padding: 5px 10px;
            border-radius: 6px;
            border: 1px solid rgba(255, 255, 255, 0.06);
            font-size: 12px;
          }

          .footer-copyright-text {
            color: #7E7A72;
            font-size: 11.5px;
            line-height: 1.6;
          }

          .footer-designed-by {
            text-align: center !important;
            font-size: 11.5px;
            margin-top: 2px;
          }
        }

        @keyframes footerFade {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </footer>
  );
}
