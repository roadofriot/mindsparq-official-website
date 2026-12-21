import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Globe,
  GraduationCap,
  LogOut,
  Menu,
  Moon,
  Shield,
  Sun,
  User,
  X
} from 'lucide-react';
import { navDropdowns } from '../../content/navigation';
import { useThemeContext } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useSiteTheme } from '../../hooks/useSiteTheme';
import { Logo } from './Logo';

/** Clean, Apple-inspired header: logo → Home, four menus, one primary CTA. */
export const Header: React.FC = () => {
  const { theme, toggleTheme } = useThemeContext();
  const { user, isStaff, profile, signOut } = useAuth();
  const { language, setLanguage } = useLanguage();
  const themeSettings = useSiteTheme();
  const headerConfig = themeSettings.header;
  const location = useLocation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [announcementDismissed, setAnnouncementDismissed] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [expandedMobile, setExpandedMobile] = useState<string | null>(null);

  const settingsRef = useRef<HTMLDivElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenMenu(null);
    setSettingsOpen(false);
    setExpandedMobile(null);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (mobileMenuOpen) {
      const original = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = original;
      };
    }
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setMobileMenuOpen(false);
      setOpenMenu(null);
      setSettingsOpen(false);
      setExpandedMobile(null);
    };
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (settingsRef.current && !settingsRef.current.contains(target)) setSettingsOpen(false);
      if (menuRef.current && !menuRef.current.contains(target)) setOpenMenu(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const headerHeight = Math.max(68, Math.min(headerConfig.height || 72, 76));
  const topMenus = headerConfig.customNavItems?.length
    ? headerConfig.customNavItems
    : [
        { id: 'nav-about', label: 'About', href: '/about' },
        { id: 'nav-learning', label: 'Learning', href: '/programs' },
        { id: 'nav-events', label: 'Events', href: '/events' },
        { id: 'nav-insights', label: 'Insights', href: '/blog' }
      ];

  const menuLabel = (href: string, fallback: string) => {
    if (language !== 'ne') return fallback;
    switch (href) {
      case '/about':
        return 'हाम्रो बारेमा';
      case '/programs':
        return 'सिकाइ';
      case '/events':
        return 'कार्यक्रम';
      case '/blog':
        return 'अन्तर्दृष्टि';
      default:
        return fallback;
    }
  };

  const ctaLabel = language === 'ne' ? 'सुरु गर्नुहोस्' : 'Get Started';
  const ctaHref = headerConfig.ctaButtonLink || '/contact';

  const utilityButton: React.CSSProperties = {
    height: '36px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    padding: '0 10px',
    borderRadius: '999px',
    border: '1px solid var(--color-border)',
    backgroundColor: 'var(--color-surface)',
    color: 'var(--color-text-secondary)',
    fontSize: '0.75rem',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'background-color var(--transition-fast), color var(--transition-fast)'
  };

  const dropdownLinkStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px',
    padding: '9px 12px',
    borderRadius: '10px',
    textDecoration: 'none',
    color: 'var(--color-text-primary)',
    fontSize: '0.875rem',
    fontWeight: 500,
    transition: 'background-color var(--transition-fast), color var(--transition-fast)'
  };

  const renderDropdown = (href: string) => {
    const items = navDropdowns[href] || [];
    if (!items.length) return null;
    return (
      <div
        role="menu"
        aria-label={`${href} submenu`}
        style={{
          position: 'absolute',
          top: 'calc(100% + 10px)',
          left: 0,
          minWidth: '280px',
          maxWidth: '340px',
          padding: '8px',
          borderRadius: '16px',
          border: '1px solid var(--color-border)',
          backgroundColor: 'var(--color-surface)',
          boxShadow: '0 18px 44px rgba(2, 6, 23, 0.14)',
          zIndex: 1100,
          animation: 'navFadeIn 0.16s ease-out'
        }}
      >
        {items.map((item) => (
          <Link
            key={`${item.href}-${item.label}`}
            to={item.href}
            role="menuitem"
            className="nav-dropdown-link"
            style={dropdownLinkStyle}
            onClick={() => {
              setOpenMenu(null);
              setMobileMenuOpen(false);
            }}
          >
            <span>
              <span style={{ display: 'block', lineHeight: 1.3 }}>{item.label}</span>
              {item.description && (
                <span style={{ display: 'block', marginTop: '2px', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                  {item.description}
                </span>
              )}
            </span>
            <ChevronRight size={14} style={{ color: 'var(--color-text-muted)', flexShrink: 0 }} aria-hidden="true" />
          </Link>
        ))}
      </div>
    );
  };

  return (
    <header
      style={{
        position: headerConfig.isSticky ? 'sticky' : 'relative',
        top: 0,
        zIndex: 1000,
        backgroundColor: 'var(--color-surface)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        borderBottom: `1px solid ${scrolled ? 'var(--color-border)' : 'transparent'}`,
        boxShadow: scrolled ? '0 4px 20px rgba(2, 6, 23, 0.06)' : 'none',
        transition: 'box-shadow var(--transition-fast), border-color var(--transition-fast)'
      }}
    >
      {headerConfig.showAnnouncement && !announcementDismissed && (
        <div
          role="region"
          aria-label="Site Announcement"
          style={{
            backgroundColor: headerConfig.announcementBg || 'var(--color-brand-primary)',
            color: '#ffffff',
            padding: '7px 16px',
            fontSize: 'var(--font-xs)',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative'
          }}
        >
          <span>{headerConfig.announcementText}</span>
          {headerConfig.announcementLink && (
            <Link to={headerConfig.announcementLink} style={{ color: '#fff', marginLeft: 8, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              Learn More <ArrowRight size={12} />
            </Link>
          )}
          {headerConfig.announcementDismissible && (
            <button
              type="button"
              onClick={() => setAnnouncementDismissed(true)}
              aria-label="Dismiss announcement"
              style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 0, color: '#fff', cursor: 'pointer' }}
            >
              <X size={14} />
            </button>
          )}
        </div>
      )}

      <div
        className="container"
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: `${headerHeight}px` }}
      >
        <div style={{ flexShrink: 0, display: 'flex', alignItems: 'center' }}>
          <Logo showTagline={false} iconSize={Math.min(headerConfig.logoHeight || 38, 40)} />
        </div>

        <nav
          ref={menuRef}
          aria-label="Main Navigation"
          className="ms-desktop-nav"
          style={{ display: 'none', alignItems: 'center', gap: '28px' }}
        >
          {topMenus.map((item) => {
            const hasDropdown = Boolean(navDropdowns[item.href]?.length);
            const isActive = location.pathname === item.href || location.pathname.startsWith(`${item.href}/`);
            const label = menuLabel(item.href, item.label);

            if (!hasDropdown) {
              return (
                <NavLink
                  key={item.href}
                  to={item.href}
                  className={({ isActive: active }) => `ms-nav-link${active ? ' active' : ''}`}
                  style={({ isActive: active }) => ({
                    position: 'relative',
                    fontSize: '0.9rem',
                    fontWeight: active || isActive ? 650 : 500,
                    color: active || isActive ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
                    textDecoration: 'none',
                    padding: '8px 0',
                    whiteSpace: 'nowrap'
                  })}
                >
                  {label}
                </NavLink>
              );
            }

            return (
              <div
                key={item.href}
                style={{ position: 'relative' }}
                onMouseEnter={() => setOpenMenu(item.href)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button
                  type="button"
                  aria-haspopup="true"
                  aria-expanded={openMenu === item.href}
                  onClick={() => setOpenMenu((prev) => (prev === item.href ? null : item.href))}
                  className={`ms-nav-link${isActive ? ' active' : ''}`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    fontSize: '0.9rem',
                    fontWeight: isActive ? 650 : 500,
                    color: isActive || openMenu === item.href ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
                    background: 'none',
                    border: 0,
                    padding: '8px 0',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {label}
                  <ChevronDown
                    size={13}
                    aria-hidden="true"
                    style={{ transition: 'transform var(--transition-fast)', transform: openMenu === item.href ? 'rotate(180deg)' : 'none' }}
                  />
                </button>
                {openMenu === item.href && renderDropdown(item.href)}
              </div>
            );
          })}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            type="button"
            onClick={() => setLanguage(language === 'en' ? 'ne' : 'en')}
            aria-label={language === 'en' ? 'Switch to Nepali' : 'Switch to English'}
            title={language === 'en' ? 'नेपाली' : 'English'}
            className="ms-desktop-util"
            style={utilityButton}
          >
            <Globe size={14} aria-hidden="true" style={{ color: 'var(--color-brand-primary)' }} />
            <span>{language === 'en' ? 'EN' : 'ने'}</span>
          </button>

          <div ref={settingsRef} className="ms-desktop-util" style={{ position: 'relative' }}>
            <button
              type="button"
              onClick={() => setSettingsOpen((prev) => !prev)}
              aria-haspopup="true"
              aria-expanded={settingsOpen}
              aria-label="Account and settings"
              title="Account & settings"
              style={utilityButton}
            >
              <User size={14} aria-hidden="true" style={{ color: 'var(--color-brand-primary)' }} />
              {user && (
                <span
                  aria-hidden="true"
                  style={{ width: 7, height: 7, borderRadius: '50%', backgroundColor: isStaff ? '#f59e0b' : '#10b981' }}
                />
              )}
              <ChevronDown size={12} aria-hidden="true" style={{ transform: settingsOpen ? 'rotate(180deg)' : 'none', transition: 'transform var(--transition-fast)' }} />
            </button>

            {settingsOpen && (
              <div
                style={{
                  position: 'absolute',
                  top: 'calc(100% + 10px)',
                  right: 0,
                  width: '264px',
                  padding: '8px',
                  borderRadius: '16px',
                  border: '1px solid var(--color-border)',
                  backgroundColor: 'var(--color-surface)',
                  boxShadow: '0 18px 44px rgba(2, 6, 23, 0.14)',
                  zIndex: 1100,
                  animation: 'navFadeIn 0.16s ease-out'
                }}
              >
                <div style={{ padding: '6px 10px 8px', fontSize: '0.6875rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-text-muted)' }}>
                  {language === 'ne' ? 'खाता र पोर्टल' : 'Account & portals'}
                </div>
                {user ? (
                  <>
                    <Link to="/learner" className="nav-dropdown-link" style={dropdownLinkStyle} onClick={() => setSettingsOpen(false)}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <GraduationCap size={16} style={{ color: 'var(--color-brand-primary)' }} />
                        <span>{profile?.display_name || user.email}</span>
                      </span>
                      <ChevronRight size={14} aria-hidden="true" />
                    </Link>
                    {isStaff && (
                      <Link to="/admin" className="nav-dropdown-link" style={dropdownLinkStyle} onClick={() => setSettingsOpen(false)}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <Shield size={16} style={{ color: '#d97706' }} /> Admin Console
                        </span>
                        <ChevronRight size={14} aria-hidden="true" />
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={async () => {
                        setSettingsOpen(false);
                        await signOut();
                      }}
                      className="nav-dropdown-link"
                      style={{ ...dropdownLinkStyle, width: '100%', border: 0, background: 'none', cursor: 'pointer', color: '#ef4444' }}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <LogOut size={16} /> {language === 'ne' ? 'साइन आउट' : 'Sign out'}
                      </span>
                    </button>
                  </>
                ) : (
                  <Link to="/auth" className="nav-dropdown-link" style={dropdownLinkStyle} onClick={() => setSettingsOpen(false)}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <User size={16} style={{ color: 'var(--color-brand-primary)' }} />
                      {language === 'ne' ? 'साइन इन' : 'Sign in'}
                    </span>
                    <ChevronRight size={14} aria-hidden="true" />
                  </Link>
                )}
                <div style={{ height: 1, backgroundColor: 'var(--color-border)', margin: '6px 4px' }} />
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="nav-dropdown-link"
                  style={{ ...dropdownLinkStyle, width: '100%', border: 0, background: 'none', cursor: 'pointer' }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
                    {theme === 'light' ? (language === 'ne' ? 'डार्क मोड' : 'Dark mode') : (language === 'ne' ? 'लाइट मोड' : 'Light mode')}
                  </span>
                </button>
              </div>
            )}
          </div>

          {headerConfig.showCtaButton && (
            <Link
              to={ctaHref}
              className="ms-desktop-util"
              style={{
                height: '38px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                padding: '0 16px',
                borderRadius: '999px',
                backgroundColor: 'var(--color-text-primary)',
                color: 'var(--color-surface)',
                fontSize: '0.8125rem',
                fontWeight: 650,
                textDecoration: 'none',
                whiteSpace: 'nowrap'
              }}
            >
              {ctaLabel}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="ms-mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="ms-mobile-toggle"
            style={{
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '999px',
              border: '1px solid var(--color-border)',
              backgroundColor: 'var(--color-surface)',
              color: 'var(--color-text-primary)',
              cursor: 'pointer'
            }}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="ms-mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="ms-mobile-panel"
          style={{
            borderTop: '1px solid var(--color-border)',
            backgroundColor: 'var(--color-surface)',
            padding: '20px 16px 28px',
            maxHeight: `calc(100vh - ${headerHeight}px)`,
            overflowY: 'auto',
            animation: 'navFadeIn 0.18s ease-out'
          }}
        >
          <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              style={{ flex: 1, padding: '8px', borderRadius: 999, border: '1px solid var(--color-border)', backgroundColor: language === 'en' ? 'var(--color-brand-primary)' : 'transparent', color: language === 'en' ? '#fff' : 'var(--color-text-secondary)', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer' }}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLanguage('ne')}
              style={{ flex: 1, padding: '8px', borderRadius: 999, border: '1px solid var(--color-border)', backgroundColor: language === 'ne' ? 'var(--color-brand-primary)' : 'transparent', color: language === 'ne' ? '#fff' : 'var(--color-text-secondary)', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer' }}
            >
              नेपाली
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              style={{ width: 40, borderRadius: 999, border: '1px solid var(--color-border)', backgroundColor: 'transparent', color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
            >
              {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
            </button>
          </div>

          <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {topMenus.map((item) => {
              const items = navDropdowns[item.href] || [];
              const isExpanded = expandedMobile === item.href;
              return (
                <div key={item.href} style={{ borderBottom: '1px solid var(--color-border)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <NavLink
                      to={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      style={{ flex: 1, padding: '13px 4px', fontSize: '0.9375rem', fontWeight: 650, color: 'var(--color-text-primary)', textDecoration: 'none' }}
                    >
                      {menuLabel(item.href, item.label)}
                    </NavLink>
                    {items.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setExpandedMobile(isExpanded ? null : item.href)}
                        aria-expanded={isExpanded}
                        aria-label={`Toggle ${item.label} submenu`}
                        style={{ width: 36, height: 36, border: 0, background: 'none', color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                      >
                        <ChevronDown size={16} style={{ transform: isExpanded ? 'rotate(180deg)' : 'none', transition: 'transform var(--transition-fast)' }} />
                      </button>
                    )}
                  </div>
                  {isExpanded && (
                    <div style={{ padding: '0 4px 10px', display: 'flex', flexDirection: 'column', gap: 2 }}>
                      {items.map((sub) => (
                        <Link
                          key={`${sub.href}-${sub.label}`}
                          to={sub.href}
                          onClick={() => setMobileMenuOpen(false)}
                          style={{ padding: '8px 12px', fontSize: '0.8125rem', color: 'var(--color-text-secondary)', textDecoration: 'none', borderRadius: 8 }}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {user ? (
              <>
                <Link to="/learner" onClick={() => setMobileMenuOpen(false)} style={{ padding: '12px 14px', borderRadius: 12, backgroundColor: 'var(--color-surface-hover)', color: 'var(--color-text-primary)', textDecoration: 'none', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <GraduationCap size={16} /> {language === 'ne' ? 'सिकारु पोर्टल' : 'Learner Portal'}
                </Link>
                {isStaff && (
                  <Link to="/admin" onClick={() => setMobileMenuOpen(false)} style={{ padding: '12px 14px', borderRadius: 12, backgroundColor: 'rgba(245, 158, 11, 0.1)', color: '#b45309', textDecoration: 'none', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Shield size={16} /> {language === 'ne' ? 'प्रशासन' : 'Admin Console'}
                  </Link>
                )}
                <button type="button" onClick={() => { setMobileMenuOpen(false); void signOut(); }} style={{ padding: '12px 14px', borderRadius: 12, border: 0, background: 'none', color: '#ef4444', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                  <LogOut size={16} /> {language === 'ne' ? 'साइन आउट' : 'Sign out'}
                </button>
              </>
            ) : (
              <Link to="/auth" onClick={() => setMobileMenuOpen(false)} style={{ padding: '12px 14px', borderRadius: 12, backgroundColor: 'var(--color-surface-hover)', color: 'var(--color-text-primary)', textDecoration: 'none', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
                <User size={16} /> {language === 'ne' ? 'साइन इन' : 'Sign in'}
              </Link>
            )}
            <Link
              to={ctaHref}
              onClick={() => setMobileMenuOpen(false)}
              style={{ marginTop: 6, padding: '13px 16px', borderRadius: 999, backgroundColor: 'var(--color-text-primary)', color: 'var(--color-surface)', textDecoration: 'none', fontWeight: 650, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
            >
              {ctaLabel} <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}

      <style>{`
        .ms-nav-link:hover { color: var(--color-brand-primary) !important; }
        .nav-dropdown-link:hover { background-color: var(--color-surface-hover) !important; }
        .ms-desktop-util:hover { background-color: var(--color-surface-hover) !important; }
        @keyframes navFadeIn {
          from { opacity: 0; transform: translateY(-6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (min-width: 960px) {
          .ms-desktop-nav { display: flex !important; }
          .ms-desktop-util { display: inline-flex !important; }
          .ms-mobile-toggle, .ms-mobile-panel { display: none !important; }
        }
      `}</style>
    </header>
  );
};
