import React, { createContext, useContext, useState, useEffect } from 'react';
import { BRAND_INFO, CITIES, PUNE_LOCALITIES, TRADITIONS, SERVICES } from '../data/vedicPanditData';
import { MULTI_CITY_SEO_PAGES } from '../data/multiCitySeoData';
import { getLocationBySlug } from '../data/locations';
import { getGuideBySlug } from '../data/guides/pujaGuidesData';
import { submitEnquiryToWebhook } from '../services/webhookService';
import { getSeoMetadata, applySeoMetadataToDom } from '../utils/seoMetadata';
import { Analytics } from '../utils/analytics';
import { loadLivePricing } from '../services/pricingService';
import { prefetchRoute } from '../utils/prefetch';
import { splitLangPrefix, localizePath } from '../i18n/paths';
import { DEFAULT_LANG } from '../i18n/languages';
import { translate } from '../i18n';

const AppContext = createContext();

export function AppProvider({ children }) {
  // Helper to parse route from pathname on initial load and browser refresh
  const parseRouteFromLocation = () => {
    if (typeof window === 'undefined') return { route: 'home', params: {} };
    
    // Normalize path by removing trailing slash except root
    const path = splitLangPrefix(window.location.pathname).path.replace(/\/$/, '') || '/';

    // 1. Root Homepage
    if (path === '/') return { route: 'home', params: {} };

    // 2. Services / Catalogue
    if (path === '/catalogue' || path === '/services') return { route: 'catalogue', params: {} };
    
    // 3. Individual Service or Multi-City Landing Page
    if (path.startsWith('/services/')) {
      const slug = path.replace('/services/', '');
      const isPoojaService = SERVICES.some(s => s.id === slug);
      if (isPoojaService) {
        return { route: 'service-detail', params: { serviceId: slug } };
      }

      const isMultiCity = MULTI_CITY_SEO_PAGES.some(p => p.slug === slug);
      if (isMultiCity) {
        return { route: 'seo-landing', params: { slug } };
      }
      
      // Check if it's a location slug mapped under /services/ (legacy alias)
      const locMatch = getLocationBySlug(slug);
      if (locMatch) {
        return { route: 'location-detail', params: { slug: locMatch.slug } };
      }

      return { route: 'not-found', params: { missingPath: path } };
    }

    // 4. Programmatic Location Pages (/locations/:slug)
    if (path.startsWith('/locations/')) {
      const rawSlug = path.replace('/locations/', '');
      let decoded = rawSlug;
      try {
        decoded = decodeURIComponent(rawSlug);
      } catch {
        decoded = rawSlug;
      }
      const slug = decoded.trim().replace(/[\s_]+/g, '-');
      const locMatch = getLocationBySlug(slug);
      if (!locMatch) {
        return { route: 'not-found', params: { missingPath: path } };
      }
      return { route: 'location-detail', params: { slug: locMatch.slug } };
    }

    // 5. Puja Guides Content Hub
    if (path === '/puja-guides') return { route: 'puja-guides-hub', params: {} };
    if (path.startsWith('/puja-guides/')) {
      const slug = path.replace('/puja-guides/', '');
      const guideMatch = getGuideBySlug(slug);
      if (!guideMatch) {
        return { route: 'not-found', params: { missingPath: path } };
      }
      return { route: 'puja-guide-detail', params: { slug: guideMatch.slug } };
    }

    // 6. Core Static Pages
    if (path === '/about' || path === '/about-us') return { route: 'about-us', params: {} };
    if (path === '/how-it-works' || path === '/how-we-work') return { route: 'how-it-works', params: {} };
    if (path === '/faqs') return { route: 'faqs', params: {} };
    if (path === '/contact' || path === '/contact-us') return { route: 'contact', params: {} };
    if (path === '/puja-materials') return { route: 'puja-materials', params: {} };
    if (path === '/temple-services') return { route: 'temple-services', params: {} };
    if (path === '/legal' || path === '/policies') return { route: 'policies', params: {} };
    if (path === '/sitemap' || path === '/sitemap.html') return { route: 'sitemap', params: {} };
    if (path === '/admin') return { route: 'admin', params: {} };
    if (path === '/404' || path === '/404.html') return { route: 'not-found', params: {} };

    // 7. Any other unknown route triggers dedicated 404 page (no soft-404)
    return { route: 'not-found', params: { missingPath: path } };
  };

  const initialRoute = parseRouteFromLocation();
  const initialIsNotFound = initialRoute.route === 'not-found';
  const parseLang = () => (typeof window === 'undefined' ? DEFAULT_LANG : splitLangPrefix(window.location.pathname).lang);

  // Navigation State
  const [currentRoute, setCurrentRoute] = useState(initialIsNotFound ? 'home' : initialRoute.route);
  const [routeParams, setRouteParams] = useState(initialIsNotFound ? {} : initialRoute.params);
  const [lang, setLang] = useState(initialIsNotFound ? DEFAULT_LANG : parseLang);

  // Redirect any unknown / 404 URL immediately to Homepage (/)
  useEffect(() => {
    if (initialIsNotFound && typeof window !== 'undefined') {
      window.history.replaceState({ route: 'home', params: {} }, '', '/');
    }
  }, [initialIsNotFound]);

  // Synchronize browser history popstate (Back / Forward buttons)
  useEffect(() => {
    const handlePopState = () => {
      const parsed = parseRouteFromLocation();
      if (parsed.route === 'not-found') {
        setCurrentRoute('home');
        setRouteParams({});
        setLang(DEFAULT_LANG);
        window.history.replaceState({ route: 'home', params: {} }, '', '/');
        return;
      }
      setCurrentRoute(parsed.route);
      setRouteParams(parsed.params);
      setLang(parseLang());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Keep <html lang> in step with the URL language and load Devanagari glyphs for hi and mr
  useEffect(() => {
    document.documentElement.lang = lang;
    if (lang !== DEFAULT_LANG && !document.getElementById('vp-devanagari-font')) {
      const link = document.createElement('link');
      link.id = 'vp-devanagari-font';
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600&display=swap';
      document.head.appendChild(link);
    }
  }, [lang]);

  // Update Dynamic SEO Head Tags & Trigger Analytics Pageview on Route Change
  useEffect(() => {
    const meta = getSeoMetadata(currentRoute, routeParams, lang);
    applySeoMetadataToDom(meta);
    if (currentRoute !== 'admin') Analytics.trackPageView(meta.title, window.location.pathname);
  }, [currentRoute, routeParams, lang]);

  // Location & Tradition Preferences
  const [selectedCity, setSelectedCity] = useState(CITIES[0]); // Pune
  const [selectedLocality, setSelectedLocality] = useState('All Pune Areas');
  const [selectedTradition, setSelectedTradition] = useState(TRADITIONS[0]); // North Indian Pandit
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Booking & Enquiry Modal State
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingService, setBookingService] = useState(null);
  const [bookingSelectedPackage, setBookingSelectedPackage] = useState(null);

  // Transient Session User Details (Purely in-memory, no localStorage persistence)
  const [user, setUser] = useState({
    isLoggedIn: false,
    name: '',
    email: '',
    phone: '',
    city: 'Pune',
    gotra: '',
    address: ''
  });

  // Live pricing: bumping the version re-renders every useApp consumer with the new prices
  const [pricingVersion, setPricingVersion] = useState(0);
  useEffect(() => {
    loadLivePricing().then((applied) => {
      if (applied) setPricingVersion((v) => v + 1);
    });
  }, []);

  // Toast System
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4500);
  };

  // Route Navigation Helper with History PushState
  const navigateTo = (route, params = {}) => {
    const targetRoute = route === 'not-found' ? 'home' : route;
    const targetParams = route === 'not-found' ? {} : params;

    try { prefetchRoute(targetRoute); } catch {}
    setCurrentRoute(targetRoute);
    setRouteParams(targetParams);
    
    if (typeof window !== 'undefined') {
      let targetPath = '/';
      if (targetRoute === 'catalogue' || targetRoute === 'services') targetPath = '/services';
      else if (targetRoute === 'service-detail') targetPath = `/services/${targetParams.serviceId || 'satyanarayan-puja'}`;
      else if (targetRoute === 'location-detail') targetPath = `/locations/${targetParams.slug || 'pandit-in-pune'}`;
      else if (targetRoute === 'puja-guides-hub' || targetRoute === 'puja-guides') targetPath = '/puja-guides';
      else if (targetRoute === 'puja-guide-detail') targetPath = `/puja-guides/${targetParams.slug || 'griha-pravesh-puja-vidhi-guide'}`;
      else if (targetRoute === 'about' || targetRoute === 'about-us') targetPath = '/about-us';
      else if (targetRoute === 'how-it-works') targetPath = '/how-it-works';
      else if (targetRoute === 'faqs') targetPath = '/faqs';
      else if (targetRoute === 'contact') targetPath = '/contact';
      else if (targetRoute === 'puja-materials') targetPath = '/puja-materials';
      else if (targetRoute === 'temple-services') targetPath = '/temple-services';
      else if (targetRoute === 'policies') targetPath = '/legal';
      else if (targetRoute === 'sitemap') targetPath = '/sitemap';
      else if (targetRoute === 'seo-landing') targetPath = `/services/${targetParams.slug || 'north-indian-pandit-in-pune'}`;

      const localizedPath = route === 'not-found' ? '/' : localizePath(targetPath, lang);
      if (window.location.pathname !== localizedPath) {
        window.history.pushState({ route: targetRoute, params: targetParams }, '', localizedPath);
      }
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // Direct WhatsApp & Phone Action Helpers
  const openWhatsAppEnquiry = (customText) => {
    const text = customText || `Namaste Panditji, I would like to enquire about booking a puja in Pune.`;
    const cleanPhone = BRAND_INFO.phoneClean.startsWith('91') ? BRAND_INFO.phoneClean : `91${BRAND_INFO.phoneClean}`;
    const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
    Analytics.trackWhatsAppClick('direct_action', { customText });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const callHelpline = () => {
    Analytics.trackPhoneClick(BRAND_INFO.phoneClean, 'direct_action');
    window.location.href = `tel:${BRAND_INFO.phoneClean}`;
  };

  // Open booking / enquiry modal for a specific puja, city and optional package
  const openBookingModal = (service = null, preselectedLocality = null, preselectedCity = null, preselectedPackage = null) => {
    let matchedService = null;
    if (service) {
      if (typeof service === 'object' && service !== null) {
        matchedService = service;
      } else if (typeof service === 'string') {
        const query = service.toLowerCase().trim();
        matchedService = SERVICES.find(s => 
          s.id.toLowerCase() === query || 
          s.name.toLowerCase() === query || 
          (query.length > 5 && s.name.toLowerCase().includes(query)) ||
          (query.length > 5 && query.includes(s.name.toLowerCase()))
        ) || null;
      }
    }
    setBookingService(matchedService);
    if (preselectedLocality) {
      setSelectedLocality(preselectedLocality);
    }
    if (preselectedCity) {
      const cityObj = CITIES.find(c => c.id.toLowerCase() === preselectedCity.toLowerCase() || c.name.toLowerCase().includes(preselectedCity.toLowerCase()));
      setSelectedCity(cityObj || preselectedCity);
    }
    setBookingSelectedPackage(preselectedPackage || null);
    setBookingModalOpen(true);
    Analytics.trackFormStarted('booking_modal', { serviceName: matchedService?.name, city: preselectedCity });
  };

  const closeBookingModal = () => {
    setBookingModalOpen(false);
    setBookingService(null);
    setBookingSelectedPackage(null);
  };

  // Submit Enquiry through Centralized Webhook
  const completeBooking = async (enquiryData) => {
    const bookingCity = enquiryData.city || (selectedCity ? (typeof selectedCity === 'string' ? selectedCity : selectedCity.name) : 'Pune');

    const result = await submitEnquiryToWebhook({
      ...enquiryData,
      city: bookingCity,
      formType: 'booking_enquiry'
    });

    if (result.success) {
      Analytics.trackFormSubmitted('booking_enquiry', enquiryData);
      showToast(translate(lang, 'toast.enquiry-received'));
    } else if (result.status === 'unavailable' || !result.isConfigured) {
      showToast(translate(lang, 'toast.enquiry-not-sent'), 'warning');
    } else {
      showToast(result.message || translate(lang, 'toast.enquiry-failed'), 'error');
    }

    return result;
  };

  return (
    <AppContext.Provider
      value={{
        pricingVersion,
        lang,
        BRAND_INFO,
        currentRoute,
        setCurrentRoute,
        routeParams,
        setRouteParams,
        navigateTo,

        // Location & Tradition
        selectedCity,
        setSelectedCity,
        selectedLocality,
        setSelectedLocality,
        PUNE_LOCALITIES,
        selectedTradition,
        setSelectedTradition,
        TRADITIONS,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,

        // Enquiry & Booking
        bookingModalOpen,
        openBookingModal,
        closeBookingModal,
        bookingService,
        bookingSelectedPackage,
        setBookingSelectedPackage,
        completeBooking,

        // Quick Communication
        openWhatsAppEnquiry,
        callHelpline,

        // User & Toast
        user,
        setUser,
        toast,
        showToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
