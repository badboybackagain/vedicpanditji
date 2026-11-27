import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { useI18n } from '../../i18n/useI18n';

export default function WhatsAppBubble() {
  const { openWhatsAppEnquiry, BRAND_INFO, currentRoute } = useApp();
  const { t } = useI18n();
  const [isAtFooter, setIsAtFooter] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const footerEl = document.querySelector('footer');
      if (!footerEl) {
        setIsAtFooter(false);
        return;
      }
      const rect = footerEl.getBoundingClientRect();
      // When footer enters the viewport (top of footer is within viewport)
      setIsAtFooter(rect.top < window.innerHeight);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [currentRoute]);

  const handleClick = (e) => {
    e.preventDefault();
    openWhatsAppEnquiry();
  };

  const label = typeof t === 'function' ? t('enquiry.connect-whatsapp') : 'Connect with Panditji on WhatsApp';

  return (
    <>
      <a
        href={BRAND_INFO?.whatsappUrl || 'https://wa.me/919766880979'}
        onClick={handleClick}
        target="_blank"
        rel="noopener noreferrer"
        className={`vp-whatsapp-bubble ${isAtFooter ? 'vp-at-footer' : ''}`}
        aria-label={label}
        title={label}
      >
        <span className="vp-whatsapp-tooltip">
          {label}
        </span>
        <svg
          viewBox="0 0 24 24"
          width="32"
          height="32"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.32a8.19 8.19 0 01-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 012.41 5.83c.02 4.54-3.68 8.24-8.22 8.24zm4.52-6.17c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.25-1.48-1.39-1.73-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.12.17 1.77 2.7 4.3 3.78.6.26 1.07.41 1.44.53.61.19 1.16.16 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.17-.48-.29z" />
        </svg>
      </a>

      <style>{`
        .vp-whatsapp-bubble {
          position: fixed;
          bottom: 26px;
          right: 26px;
          z-index: 990;
          width: 58px;
          height: 58px;
          border-radius: 50%;
          background: #25D366;
          color: #FFFFFF;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 16px rgba(37, 211, 102, 0.42), 0 2px 6px rgba(0, 0, 0, 0.18);
          cursor: pointer;
          text-decoration: none;
          transition: transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1), bottom 0.28s ease, box-shadow 0.22s ease;
          user-select: none;
          -webkit-tap-highlight-color: transparent;
          animation: vpWhatsAppPulse 2.8s infinite;
        }

        .vp-whatsapp-bubble:hover {
          transform: scale(1.08);
          box-shadow: 0 6px 22px rgba(37, 211, 102, 0.58), 0 4px 10px rgba(0, 0, 0, 0.22);
          animation: none;
        }

        .vp-whatsapp-bubble:active {
          transform: scale(0.94);
        }

        .vp-whatsapp-tooltip {
          position: absolute;
          right: calc(100% + 12px);
          background: #1C1E1B;
          color: #FFFFFF;
          padding: 7px 12px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          white-space: nowrap;
          pointer-events: none;
          opacity: 0;
          transform: translateX(6px);
          transition: opacity 0.2s ease, transform 0.2s ease;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
          border: 1px solid rgba(255, 255, 255, 0.12);
        }

        .vp-whatsapp-tooltip::after {
          content: '';
          position: absolute;
          top: 50%;
          right: -5px;
          transform: translateY(-50%);
          border-width: 5px 0 5px 6px;
          border-style: solid;
          border-color: transparent transparent transparent #1C1E1B;
        }

        .vp-whatsapp-bubble:hover .vp-whatsapp-tooltip {
          opacity: 1;
          transform: translateX(0);
        }

        @keyframes vpWhatsAppPulse {
          0% {
            box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.55), 0 4px 16px rgba(37, 211, 102, 0.35);
          }
          70% {
            box-shadow: 0 0 0 14px rgba(37, 211, 102, 0), 0 4px 16px rgba(37, 211, 102, 0.35);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(37, 211, 102, 0), 0 4px 16px rgba(37, 211, 102, 0.35);
          }
        }

        @media (max-width: 768px) {
          .vp-whatsapp-tooltip {
            display: none;
          }
          .vp-whatsapp-bubble {
            bottom: calc(20px + env(safe-area-inset-bottom, 0px));
            right: 18px;
            width: 54px;
            height: 54px;
          }
          /* Lift the bubble higher when reaching the footer so "Team Nirosha" is fully visible */
          .vp-whatsapp-bubble.vp-at-footer {
            bottom: calc(85px + env(safe-area-inset-bottom, 0px));
          }
          .vp-whatsapp-bubble svg {
            width: 29px;
            height: 29px;
          }
        }
      `}</style>
    </>
  );
}
