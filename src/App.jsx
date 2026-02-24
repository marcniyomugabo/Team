import React, { useState, useEffect, useRef, useCallback } from 'react';
import logo from '/image/logo.png';
import './App.css';
import { Services, Portfolio, Team, Contact } from './components';
import SupportChatWidget from './components/SupportChatWidget.jsx';
import CorporateNavbar from './components/CorporateNavbar.jsx';


const slides = [
  {
    title: "Meet Our",
    highlight: "Expert Team",
    subtitle: "of Digital Specialists.",
    description: "6 talented professionals including Backend Designers, Frontend Specialists, Analysts, Graphic Designers, and Embedded Systems Engineers working together to bring your vision to life.",
    feature: "Team Excellence",
    featureText: "Combined expertise in full-stack development and digital solutions"
  },
  {
    title: "Our Mission &",
    highlight: "System Goals",
    subtitle: "for Digital Innovation.",
    description: "To deliver cutting-edge digital solutions that drive business growth and technological advancement in Rwanda and beyond.",
    feature: "Strategic Vision",
    featureText: "Building scalable, secure, and innovative digital ecosystems"
  },
  {
    title: "Our Expert",
    highlight: "Team Members",
    subtitle: "and their roles.",
    description: "Olivier IRASUBIZA (CEO), Jean De Dieu IRANZI (Frontend), Marc NIYOMUGABO (Frontend), Peace MUTONI (Analyst), Obed NIYONSHUTI (Graphic Design), and Bonheur NSHUTI (Embedded Systems).",
    feature: "Diverse Expertise",
    featureText: "Comprehensive skills covering all aspects of digital solutions"
  },
  {
    title: "Client Success &",
    highlight: "Future Vision",
    subtitle: "for sustainable growth.",
    description: "Committed to delivering exceptional digital experiences while expanding our portfolio and technological capabilities in the region.",
    feature: "Growth Strategy",
    featureText: "Focused on innovation, quality, and client satisfaction"
  }
];

const heroMetrics = [
  { label: 'Projects shipped', value: 48, suffix: '+' },
  { label: 'Active clients', value: 18 },
  { label: 'Core experts', value: 12 },
  { label: 'Client satisfaction', value: 98, suffix: '%' },
];

const baseAssetUrl = (path) => {
  const base = import.meta?.env?.BASE_URL || '/';
  const normalizedPath = path.startsWith('/') ? path.slice(1) : path;
  return `${base}${normalizedPath}`;
};

const dataEndpoints = {
  services: baseAssetUrl('data/services.json'),
  portfolio: baseAssetUrl('data/portfolio.json'),
  team: baseAssetUrl('data/team.json'),
  socialProof: baseAssetUrl('data/socialProof.json'),
  insights: baseAssetUrl('data/insights.json'),
};

function App() {
  const prefersSystemDark = () => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  };

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      const storedPreference = localStorage.getItem('darkMode');
      if (storedPreference !== null) {
        return JSON.parse(storedPreference);
      }
    } catch (error) {
      console.warn('Unable to read theme preference', error);
    }
    return prefersSystemDark();
  });
  const [spinnerVisible, setSpinnerVisible] = useState(true);
  const [spinnerStage, setSpinnerStage] = useState('loading');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isSliderPaused, setIsSliderPaused] = useState(false);
  const [servicesState, setServicesState] = useState({ loading: true, error: null, data: [] });
  const [portfolioState, setPortfolioState] = useState({ loading: true, error: null, data: [] });
  const [teamState, setTeamState] = useState({ loading: true, error: null, data: [] });
  const [socialProofState, setSocialProofState] = useState({ loading: true, error: null, data: { testimonials: [], partners: [] } });
  const [insightsState, setInsightsState] = useState({ loading: true, error: null, data: [] });
  const [heroMetricValues, setHeroMetricValues] = useState(heroMetrics.map(() => 0));
  const [heroMetricsActive, setHeroMetricsActive] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const sliderIntervalRef = useRef(null);
  const spinnerExitTimer = useRef(null);
  const heroSectionRef = useRef(null);
  const heroSliderRef = useRef(null);
  const heroMetricIntervalsRef = useRef([]);
  const [sliderAutoPaused, setSliderAutoPaused] = useState(false);
  const [selectedInsight, setSelectedInsight] = useState(null);
  const [isInsightModalOpen, setInsightModalOpen] = useState(false);
  const insightModalRef = useRef(null);

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  const closeMobileMenu = () => setIsMenuOpen(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  const toggleSliderPause = () => {
    setIsSliderPaused((prev) => !prev);
  };

  const handleDotClick = (index) => {
    setCurrentSlide(index);
    setIsSliderPaused(true);
  };

  const fetchSectionData = useCallback(async (sectionKey) => {
    const endpoint = dataEndpoints[sectionKey];
    if (!endpoint) return;

    const setterMap = {
      services: setServicesState,
      portfolio: setPortfolioState,
      team: setTeamState,
      socialProof: setSocialProofState,
      insights: setInsightsState,
    };

    const setter = setterMap[sectionKey];
    if (!setter) return;

    setter((prev) => ({
      ...prev,
      loading: true,
      error: null,
    }));

    try {
      const response = await fetch(endpoint);
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      const data = await response.json();
      setter({ loading: false, error: null, data });
    } catch (error) {
      console.error(`Failed to fetch ${sectionKey} data`, error);
      setter({
        loading: false,
        error: 'Unable to load this section. Please try again later.',
        data: [],
      });
    }
  }, [setPortfolioState, setServicesState, setTeamState]);

  const handleRetry = useCallback((sectionKey) => {
    fetchSectionData(sectionKey);
  }, [fetchSectionData]);

  const renderDataSection = (state, sectionKey, renderContent, skeletonCount = 3) => {
    if (state.error) {
      return (
        <section id={sectionKey} className="section-placeholder section-placeholder--error">
          <div className="section-heading">
            <h2>Unable to load this section</h2>
            <p>{state.error}</p>
          </div>
          <button type="button" className="btn-secondary" onClick={() => handleRetry(sectionKey)}>
            Retry loading
          </button>
        </section>
      );
    }

    if (state.loading) {
      return (
        <section id={sectionKey} className="section-placeholder" aria-live="polite" aria-busy="true">
          <div className="skeleton-heading"></div>
          <div className="skeleton-subheading"></div>
          <div className="skeleton-grid">
            {Array.from({ length: skeletonCount }).map((_, index) => (
              <div key={index} className="skeleton-card">
                <span className="skeleton-line skeleton-line--badge"></span>
                <span className="skeleton-line skeleton-line--title"></span>
                <span className="skeleton-line skeleton-line--body"></span>
                <span className="skeleton-line skeleton-line--body"></span>
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (!state.data || state.data.length === 0) {
      return (
        <section id={sectionKey} className="section-placeholder">
          <div className="section-heading">
            <h2>Nothing to display yet</h2>
            <p>Content for this section will appear soon. Please check back later.</p>
          </div>
        </section>
      );
    }

    return renderContent(state.data);
  };

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem('darkMode', JSON.stringify(darkMode));
    } catch (error) {
      console.warn('Unable to persist theme preference', error);
    }
  }, [darkMode]);

  useEffect(() => {
    if (prefersReducedMotion) {
      setSpinnerVisible(false);
      return;
    }

    const loadingTimer = setTimeout(() => {
      setSpinnerStage('splitting');
      spinnerExitTimer.current = setTimeout(() => {
        setSpinnerVisible(false);
      }, 900);
    }, 2200);

    return () => {
      clearTimeout(loadingTimer);
      if (spinnerExitTimer.current) {
        clearTimeout(spinnerExitTimer.current);
      }
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (isSliderPaused || sliderAutoPaused || prefersReducedMotion) {
      if (sliderIntervalRef.current) {
        clearInterval(sliderIntervalRef.current);
      }
      return;
    }

    sliderIntervalRef.current = setInterval(() => {
      nextSlide();
    }, 6000);

    return () => {
      if (sliderIntervalRef.current) {
        clearInterval(sliderIntervalRef.current);
      }
    };
  }, [isSliderPaused, nextSlide, prefersReducedMotion, sliderAutoPaused]);

  useEffect(() => {
    const handleKeydown = (event) => {
      const activeTag = document.activeElement?.tagName;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(activeTag || '')) return;

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        nextSlide();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        prevSlide();
      }
    };

    window.addEventListener('keydown', handleKeydown);
    return () => window.removeEventListener('keydown', handleKeydown);
  }, [nextSlide, prevSlide]);

  useEffect(() => {
    fetchSectionData('services');
    fetchSectionData('portfolio');
    fetchSectionData('team');
    fetchSectionData('socialProof');
    fetchSectionData('insights');
  }, [fetchSectionData]);

  useEffect(() => {
    const section = heroSectionRef.current;
    if (!section || heroMetricsActive) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setHeroMetricsActive(true);
          }
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
    };
  }, [heroMetricsActive, prefersReducedMotion]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event) => setPrefersReducedMotion(event.matches);

    handleChange(mediaQuery);

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }

    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, []);

  useEffect(() => {
    if (!heroMetricsActive) return;

    if (prefersReducedMotion) {
      setHeroMetricValues(heroMetrics.map((metric) => metric.value));
      return;
    }

    heroMetricIntervalsRef.current.forEach((interval) => clearInterval(interval));
    heroMetricIntervalsRef.current = [];

    heroMetrics.forEach((metric, index) => {
      const increment = Math.max(1, Math.round(metric.value / 60));
      heroMetricIntervalsRef.current[index] = setInterval(() => {
        setHeroMetricValues((prev) => {
          const next = [...prev];
          if (next[index] >= metric.value) {
            clearInterval(heroMetricIntervalsRef.current[index]);
            next[index] = metric.value;
            return next;
          }
          next[index] = Math.min(metric.value, next[index] + increment);
          return next;
        });
      }, 30);
    });

    return () => {
      heroMetricIntervalsRef.current.forEach((interval) => clearInterval(interval));
    };
  }, [heroMetricsActive]);

  useEffect(() => {
    const handleScroll = () => {
      const scrolledPastHeader = window.scrollY > 50;
      const nearPageBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 200;
      setScrolled(scrolledPastHeader);
      setShowScrollTop(scrolledPastHeader || nearPageBottom);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768 && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };

    const handleKeydown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeydown);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeydown);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openInsightModal = (article) => {
    setSelectedInsight(article);
    setInsightModalOpen(true);
  };

  const closeInsightModal = () => {
    setInsightModalOpen(false);
    setSelectedInsight(null);
  };

  useEffect(() => {
    if (!isInsightModalOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeInsightModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isInsightModalOpen]);

  useEffect(() => {
    if (isInsightModalOpen) {
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(() => {
        insightModalRef.current?.focus();
      });
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isInsightModalOpen]);

  const sliderStatusMessage = `Slide ${currentSlide + 1} of ${slides.length} ${
    sliderAutoPaused || isSliderPaused || prefersReducedMotion ? '(paused)' : ''
  }`;

  const handleSliderFocus = () => {
    setSliderAutoPaused(true);
  };

  const handleSliderBlur = () => {
    requestAnimationFrame(() => {
      if (!heroSliderRef.current) return;
      const activeEl = document.activeElement;
      if (activeEl && heroSliderRef.current.contains(activeEl)) {
        return;
      }
      setSliderAutoPaused(false);
    });
  };

  return (
    <div className="app">
      {spinnerVisible && (
        <div className={`intro-spinner-overlay ${spinnerStage === 'splitting' ? 'intro-spinner-overlay--split' : ''}`}>
          <div className="intro-spinner-panels">
            <div className="intro-spinner-panel intro-spinner-panel-top"></div>
            <div className="intro-spinner-panel intro-spinner-panel-bottom"></div>
          </div>
          <div className={`intro-spinner ${spinnerStage === 'splitting' ? 'intro-spinner--hide' : ''}`}>
            <div className="intro-spinner-ring">
              <span className="intro-spinner-arc intro-spinner-arc-top"></span>
              <span className="intro-spinner-arc intro-spinner-arc-bottom"></span>
              <div className="intro-spinner-core">
                <img src={logo} alt="Developer Alliance logo" />
              </div>
            </div>
            <p>Loading Developer Alliance</p>
          </div>
        </div>
      )}

      {/* ====== CORPORATE NAVIGATION ====== */}
      <CorporateNavbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <main id="main-content">
        {/* ====== HERO ====== */}
        <section id="home" className="hero" ref={heroSectionRef}>
        <div
          className="hero-slider"
          ref={heroSliderRef}
          role="region"
          aria-label="Featured highlights"
          aria-live="polite"
          aria-describedby="slider-status"
          onFocusCapture={handleSliderFocus}
          onBlurCapture={handleSliderBlur}
        >
          <p id="slider-status" className="sr-only">{sliderStatusMessage}</p>
          <div className="slides-container">
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`slide ${index === currentSlide ? 'active' : ''}`}
              >
                <div className="container hero-inner">
                  <div className="hero-content">
                    <div className="badge">
                      <span className="badge-dot"></span>
                      Developer Alliance Team
                    </div>
                    <h1>
                      {slide.title}
                      <span className="highlight">{slide.highlight}</span>
                      {slide.subtitle}
                    </h1>
                    <p>
                      {slide.description}
                    </p>

                    <div className="slide-feature">
                      <div className="feature-icon">
                        <span className="feature-badge">{slide.feature}</span>
                      </div>
                      <div className="feature-description">
                        <p>{slide.featureText}</p>
                      </div>
                    </div>

                    <div className="hero-actions">
                      <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>
                        <button className="btn-primary">Get a free quote</button>
                      </a>
                      <a href="#portfolio" onClick={(e) => { e.preventDefault(); scrollToSection('portfolio'); }}>
                        <button className="btn-secondary">View our work</button>
                      </a>
                    </div>

                    <div className="hero-meta" aria-live="polite">
                      {heroMetrics.map((metric, index) => (
                        <div key={metric.label} className="hero-metric">
                          <span className="hero-metric-value">
                            {heroMetricValues[index]}
                            {metric.suffix || ''}
                          </span>
                          <span className="hero-metric-label">{metric.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="hero-visual">
                    <div className="hero-card">
                      <h2>Digital studio from Rwanda</h2>
                      <p>
                        We combine clean design, fast development and scalable web applications
                        to help your brand grow online.
                      </p>
                      <div className="hero-pill-list">
                        <div className="hero-pill">Websites</div>
                        <div className="hero-pill">Web Apps</div>
                        <div className="hero-pill">UI & Branding</div>
                        <div className="hero-pill">Social Media</div>
                        <div className="hero-pill">Custom Systems</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="slider-dots">
            {slides.map((_, index) => (
              <button
                key={index}
                type="button"
                className={`dot ${index === currentSlide ? 'active' : ''}`}
                onClick={() => handleDotClick(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === currentSlide ? 'true' : undefined}
              />
            ))}
          </div>
          <div className="slider-controls" role="group" aria-label="Slider controls">
            <button type="button" className="slider-btn" onClick={prevSlide} aria-label="Previous slide">
              <i className="bi bi-chevron-left" aria-hidden="true"></i>
            </button>
            <button type="button" className="slider-btn" onClick={nextSlide} aria-label="Next slide">
              <i className="bi bi-chevron-right" aria-hidden="true"></i>
            </button>
            <button
              type="button"
              className="slider-pause"
              onClick={toggleSliderPause}
              aria-label={isSliderPaused ? 'Resume slider autoplay' : 'Pause slider autoplay'}
              aria-pressed={isSliderPaused}
            >
              <i className={`bi ${isSliderPaused ? 'bi-play-fill' : 'bi-pause-fill'}`} aria-hidden="true"></i>
              <span>{isSliderPaused ? 'Play' : 'Pause'}</span>
            </button>
          </div>
        </div>
        </section>

        {/* ====== SERVICES ====== */}
        {renderDataSection(servicesState, 'services', (data) => <Services services={data} />, 3)}

        {/* ====== PORTFOLIO ====== */}
        {renderDataSection(portfolioState, 'portfolio', (data) => <Portfolio projects={data} />, 2)}

        {/* ====== TEAM ====== */}
        {renderDataSection(teamState, 'team', (data) => <Team members={data} />, 3)}

        {/* ====== TESTIMONIALS & PARTNERS ====== */}
        {/* ====== INSIGHTS ====== */}
        {renderDataSection(
          insightsState,
          'insights',
          (data) => (
            <section className="insights-section">
              <div className="container">
                <div className="section-heading">
                  <h2>Latest insights</h2>
                  <p>Stay updated with playbooks and perspective from the Developer Alliance team.</p>
                </div>

                <div className="insights-grid">
                  {data.map((article) => (
                    <article key={article.id} className="insight-card">
                      <div className="insight-meta">
                        <span className="insight-category">{article.category}</span>
                        <span>{new Date(article.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                      </div>
                      <h3>{article.title}</h3>
                      <p>{article.excerpt}</p>
                      <div className="insight-footer">
                        <span>By {article.author}</span>
                        <span>{article.readTime}</span>
                      </div>
                      <button
                        type="button"
                        className="insight-cta"
                        onClick={() => openInsightModal(article)}
                        aria-label={`Read the story "${article.title}"`}
                      >
                        Read story
                        <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
                      </button>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          ),
          3
        )}

        {/* ====== CONTACT ====== */}
        <Contact />
      </main>

      {/* ====== FOOTER ====== */}
      <footer>
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>About Us</h3>
              <p>We are Developer Alliance Team, a dedicated group of professionals creating modern digital experiences including web development, graphic design, and innovative IT solutions for businesses.</p>
            </div>
            
            <div className="footer-section">
              <h3>Contact</h3>
              <div className="contact-detail">
                <strong>Email:</strong> 
                <a href="mailto:developerallianceteam@gmail.com" className="footer-link">developerallianceteam@gmail.com</a>
              </div>
              <div className="contact-detail">
                <strong>Phone / WhatsApp:</strong> 
                <a href="https://wa.me/250792431460" target="_blank" rel="noopener noreferrer" className="footer-link">+250 792 431 460</a>
              </div>
              <div className="contact-detail">
                <strong>Location:</strong> Kigali, Rwanda (and remote)
              </div>
            </div>
            
            <div className="footer-section">
              <h3>Follow Us</h3>
              <div className="social-list">
                <a href="https://facebook.com/developerolivier" target="_blank" rel="noopener noreferrer" className="social-pill">
                  <i className="bi bi-facebook"></i> Facebook
                </a>
                <a href="https://instagram.com/developerallianceteam" target="_blank" rel="noopener noreferrer" className="social-pill">
                  <i className="bi bi-instagram"></i> Instagram
                </a>
                <a href="https://twitter.com/developerallianceteam" target="_blank" rel="noopener noreferrer" className="social-pill">
                  <i className="bi bi-twitter-x"></i> X (Twitter)
                </a>
                <a href="https://linkedin.com/company/developerallianceteam" target="_blank" rel="noopener noreferrer" className="social-pill">
                  <i className="bi bi-linkedin"></i> LinkedIn
                </a>
                <a href="https://github.com/developerallianceteam" target="_blank" rel="noopener noreferrer" className="social-pill">
                  <i className="bi bi-github"></i> GitHub
                </a>
                <a href="mailto:developerallianceteam@gmail.com" className="social-pill">
                  <i className="bi bi-envelope"></i> Email
                </a>
                <a href="https://wa.me/250792431460" target="_blank" rel="noopener noreferrer" className="social-pill">
                  <i className="bi bi-whatsapp"></i> WhatsApp
                </a>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <div className="footer-links">
              <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>Back to top</a>
              <a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}>Services</a>
              <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>Contact</a>
            </div>
            <div className="footer-copyright">
              &copy; {currentYear} Developer Alliance Team. All rights reserved.
            </div>
          </div>
        </div>
      </footer>

      {isInsightModalOpen && selectedInsight && (
        <div className="insight-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="insight-modal-title" aria-describedby="insight-modal-description">
          <div className="insight-modal" ref={insightModalRef} tabIndex={-1}>
            <div className="insight-modal-header">
              <div>
                <p className="insight-modal-category">{selectedInsight.category}</p>
                <h3 id="insight-modal-title">{selectedInsight.title}</h3>
                <p className="insight-modal-meta">
                  {new Date(selectedInsight.date).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })} · {selectedInsight.readTime} read · {selectedInsight.author}
                </p>
              </div>
              <button type="button" className="insight-modal-close" onClick={closeInsightModal} aria-label="Close insight details">
                <i className="bi bi-x-lg" aria-hidden="true"></i>
              </button>
            </div>
            <div className="insight-modal-body" id="insight-modal-description">
              <p>{selectedInsight.excerpt}</p>
              <p className="insight-modal-note">
                Full publication is coming soon. Reach out via the contact section if you'd like early access to this playbook.
              </p>
            </div>
            <div className="insight-modal-actions">
              <button type="button" className="btn-secondary" onClick={closeInsightModal}>
                Close
              </button>
              <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); closeInsightModal(); }}>
                <button className="btn-primary">Talk to our team</button>
              </a>
            </div>
          </div>
        </div>
      )}

      {showScrollTop && (
        <button type="button" className="scroll-to-top" onClick={scrollToTop} aria-label="Scroll to top">
          <i className="bi bi-arrow-up"></i>
        </button>
      )}

      <SupportChatWidget prefersReducedMotion={prefersReducedMotion} />
    </div>
  );
};

export default App;
