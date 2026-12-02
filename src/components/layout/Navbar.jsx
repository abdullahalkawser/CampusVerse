
'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

import {
  Compass,
  BrainCircuit,
  GraduationCap,
  BookOpen,
  User,
  LogOut,
  LogIn,
  Menu,
  X,
  Sparkles,
  ChevronDown
} from 'lucide-react';

const NAV_ITEMS = [
  {
    id: 'smart-campus-life',
    path: '/smart-campus-life',
    label: 'Smart Campus Life',
    shortLabel: 'Campus Life',
    icon: Compass,
    activeBg: 'from-cyan-500/30 via-sky-500/25 to-blue-600/30',
    borderGlow: 'border-cyan-400/50',
    iconColor: 'text-cyan-300',
    dotColor: 'bg-cyan-400'
  },
  {
    id: 'ai-career',
    path: '/ai-career',
    label: 'AI Career & Skill Development',
    shortLabel: 'AI Career',
    icon: BrainCircuit,
    activeBg: 'from-fuchsia-500/30 via-purple-500/25 to-indigo-600/30',
    borderGlow: 'border-fuchsia-400/50',
    iconColor: 'text-fuchsia-300',
    dotColor: 'bg-fuchsia-400'
  },
  {
    id: 'smart-learning',
    path: '/smart-learning',
    label: 'Smart Learning & Academics',
    shortLabel: 'Smart Learning',
    icon: GraduationCap,
    activeBg: 'from-emerald-500/30 via-teal-500/25 to-cyan-600/30',
    borderGlow: 'border-emerald-400/50',
    iconColor: 'text-emerald-300',
    dotColor: 'bg-emerald-400'
  },
  {
    id: 'study-resource-hub',
    path: '/study-resource-hub',
    label: 'Study Resource Hub',
    shortLabel: 'Resource Hub',
    icon: BookOpen,
    activeBg: 'from-amber-500/30 via-orange-500/25 to-rose-500/30',
    borderGlow: 'border-amber-400/50',
    iconColor: 'text-amber-300',
    dotColor: 'bg-amber-400'
  }
];

const AVATAR_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
    <defs>
      <linearGradient id="avatarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#22d3ee"/>
        <stop offset="50%" stop-color="#a855f7"/>
        <stop offset="100%" stop-color="#f43f5e"/>
      </linearGradient>
    </defs>
    <rect width="120" height="120" fill="url(#avatarGrad)"/>
    <circle cx="60" cy="46" r="22" fill="#f8fafc"/>
    <path d="M24 108c0-20 16-34 36-34s36 14 36 34" fill="#f8fafc"/>
    <circle cx="52" cy="44" r="2.6" fill="#0f172a"/>
    <circle cx="68" cy="44" r="2.6" fill="#0f172a"/>
    <path d="M54 53c3 3 9 3 12 0" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round" fill="none"/>
  </svg>
`)}`;

const getTabFromPath = (pathname) => {
  if (!pathname || pathname === '/' || pathname === '/home') {
    return 'home';
  }

  const matched = NAV_ITEMS.find((item) =>
    pathname.startsWith(item.path)
  );

  return matched ? matched.id : 'home';
};

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const activeTab = getTabFromPath(pathname);

  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [shimmerSweep, setShimmerSweep] = useState(false);
  const [clickedId, setClickedId] = useState(null);

  const navTrackRef = useRef(null);
  const itemRefs = useRef({});
  const profileRef = useRef(null);
  const headerRef = useRef(null);

  const [pill, setPill] = useState({
    left: 0,
    width: 0,
    opacity: 0
  });

  const activeItemObj = NAV_ITEMS.find(
    (item) => item.id === activeTab
  );

  // Sync active navigation indicator
  const syncPill = () => {
    const activeEl = itemRefs.current[activeTab];

    if (activeEl && navTrackRef.current) {
      setPill({
        left: activeEl.offsetLeft,
        width: activeEl.offsetWidth,
        opacity: 1
      });
    } else {
      setPill((prev) => ({
        ...prev,
        opacity: 0
      }));
    }
  };

  useEffect(() => {
    syncPill();

    window.addEventListener('resize', syncPill);

    const t = setTimeout(syncPill, 90);

    return () => {
      window.removeEventListener('resize', syncPill);
      clearTimeout(t);
    };
  }, [activeTab, pathname]);

  // Close menus when clicking outside
  useEffect(() => {
    const handleOutside = (e) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(e.target)
      ) {
        setProfileOpen(false);
      }

      if (
        headerRef.current &&
        !headerRef.current.contains(e.target)
      ) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutside);

    return () => {
      document.removeEventListener('mousedown', handleOutside);
    };
  }, []);

  // Navigation handler
  const handleNavigate = (path, id) => {
    setClickedId(id);

    setTimeout(() => {
      setClickedId(null);
    }, 450);

    setMobileMenuOpen(false);
    setProfileOpen(false);
    setShimmerSweep(false);

    requestAnimationFrame(() => {
      setShimmerSweep(true);
    });

    if (pathname !== path) {
      router.push(path);
    }
  };

  // LOGOUT HANDLER
  const handleLogout = () => {
    setProfileOpen(false);
    setMobileMenuOpen(false);
    setIsLoggedIn(false);

    // Navigate to login page
    router.push('/login');
  };

  return (
    <>
      <style>{`
        @keyframes rainbowFlow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        @keyframes titleShimmer {
          0%, 100% {
            color: #67e8f9;
            text-shadow: 0 0 12px rgba(34, 211, 238, 0.5);
          }
          50% {
            color: #f5d0fe;
            text-shadow: 0 0 18px rgba(232, 121, 249, 0.65);
          }
        }

        @keyframes cube3DIdle {
          0%, 100% {
            transform: perspective(600px) rotateY(-16deg) rotateX(10deg) translateY(0px);
          }
          50% {
            transform: perspective(600px) rotateY(18deg) rotateX(-10deg) translateY(-2px);
          }
        }

        @keyframes iconGentleFloat {
          0%, 100% {
            transform: translateY(0px) scale(1);
          }
          50% {
            transform: translateY(-2px) scale(1.08);
          }
        }

        @keyframes ambientLightSlide {
          0% { transform: translateX(-120%); opacity: 0.1; }
          50% { opacity: 0.45; }
          100% { transform: translateX(260%); opacity: 0.1; }
        }

        @keyframes clickSweep {
          0% { transform: translateX(-130%) skewX(-24deg); opacity: 0; }
          35% { opacity: 0.7; }
          100% { transform: translateX(360%) skewX(-24deg); opacity: 0; }
        }

        @keyframes clickBounce3D {
          0% { transform: perspective(700px) translateZ(0) scale(1); }
          40% { transform: perspective(700px) translateZ(-10px) scale(0.94); }
          100% { transform: perspective(700px) translateZ(12px) scale(1.03); }
        }

        @keyframes menu3DOpen {
          0% {
            opacity: 0;
            transform: perspective(1000px) rotateX(-16deg) translateY(-10px) scale(0.96);
          }
          100% {
            opacity: 1;
            transform: perspective(1000px) rotateX(0deg) translateY(0px) scale(1);
          }
        }

        .rainbow-frame {
          background: linear-gradient(120deg, #06b6d4, #8b5cf6, #ec4899, #f59e0b, #10b981, #06b6d4);
          background-size: 300% 300%;
          animation: rainbowFlow 6s ease infinite;
        }

        .brand-title-visible {
          color: #67e8f9;
          animation: titleShimmer 3.6s ease-in-out infinite;
        }

        .cube-3d-anim {
          transform-style: preserve-3d;
          animation: cube3DIdle 3.8s ease-in-out infinite;
        }

        .icon-idle-anim {
          animation: iconGentleFloat 2.8s ease-in-out infinite;
        }

        .ambient-slide-anim {
          animation: ambientLightSlide 5s ease-in-out infinite;
        }

        .click-sweep-anim {
          animation: clickSweep 0.75s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .click-3d-anim {
          animation: clickBounce3D 0.42s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .menu-3d-anim {
          transform-origin: top center;
          animation: menu3DOpen 0.32s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .nav-pill-3d {
          transform-style: preserve-3d;
          transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), color 0.2s ease, background-color 0.2s ease;
        }

        .nav-pill-3d:hover {
          transform: perspective(700px) translateZ(10px) translateY(-1.5px);
        }
      `}</style>

      <header
        ref={headerRef}
        className="sticky top-0 z-50 w-full px-2 sm:px-5 lg:px-8 pt-2 sm:pt-3.5"
      >
        <div className="relative w-full max-w-7xl mx-auto rounded-2xl p-[1.5px] rainbow-frame shadow-[0_14px_40px_rgba(0,0,0,0.65)]">

          <nav
            aria-label="Main Navigation"
            className="relative rounded-[15px] bg-slate-950/95 backdrop-blur-2xl overflow-visible"
          >

            {/* Ambient Animation */}
            <div className="absolute inset-0 rounded-[15px] overflow-hidden pointer-events-none">

              <div className="ambient-slide-anim absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-fuchsia-400/15 to-transparent" />

              {shimmerSweep && (
                <div
                  onAnimationEnd={() => setShimmerSweep(false)}
                  className="click-sweep-anim absolute top-0 bottom-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                />
              )}

            </div>

            <div className="relative z-10 px-2.5 sm:px-5 h-14 sm:h-16 lg:h-[70px] flex items-center justify-between gap-2 sm:gap-3">

              {/* BRAND LOGO */}
              <Link
                href="/"
                onClick={() => handleNavigate('/', 'home')}
                className={`flex items-center gap-2 sm:gap-3 shrink-0 focus:outline-none ${
                  clickedId === 'home' ? 'click-3d-anim' : ''
                }`}
              >

                <div className="cube-3d-anim relative w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-cyan-400 via-fuchsia-500 to-amber-400 p-[2px] shadow-[0_0_20px_rgba(168,85,247,0.5)]">

                  <div className="w-full h-full rounded-[10px] bg-slate-950 flex items-center justify-center">

                    <svg
                      viewBox="0 0 24 24"
                      className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-300 transition-transform duration-500 hover:rotate-180"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                    >
                      <polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2" />
                      <circle
                        cx="12"
                        cy="12"
                        r="3"
                        className="fill-fuchsia-400/50 animate-pulse"
                      />
                    </svg>

                  </div>
                </div>

                <div className="flex flex-col">

                  <span className="text-xs sm:text-base lg:text-xl font-black tracking-wide sm:tracking-wider brand-title-visible whitespace-nowrap">
                    CAMPUS VERSE
                  </span>

                  <span className="hidden sm:flex items-center gap-1 text-[10px] font-semibold text-slate-300 tracking-widest uppercase">

                    <Sparkles
                      className="w-2.5 h-2.5 text-amber-400 animate-spin"
                      style={{ animationDuration: '4.5s' }}
                    />

                    Smart Hub

                  </span>

                </div>
              </Link>

              {/* DESKTOP NAVIGATION */}
              <div
                ref={navTrackRef}
                className="hidden md:flex relative items-center p-1.5 rounded-xl bg-slate-900/90 border border-white/10"
              >

                <div
                  className={`absolute top-1.5 bottom-1.5 rounded-lg bg-gradient-to-r ${
                    activeItemObj
                      ? activeItemObj.activeBg
                      : 'from-cyan-500/25 to-purple-500/25'
                  } border ${
                    activeItemObj
                      ? activeItemObj.borderGlow
                      : 'border-cyan-400/40'
                  } transition-all duration-300 ease-out pointer-events-none`}
                  style={{
                    left: `${pill.left}px`,
                    width: `${pill.width}px`,
                    opacity: pill.opacity
                  }}
                />

                {NAV_ITEMS.map((item, index) => {

                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  const isClicked = clickedId === item.id;

                  return (
                    <Link
                      key={item.id}
                      href={item.path}
                      ref={(el) => (itemRefs.current[item.id] = el)}
                      onClick={() => handleNavigate(item.path, item.id)}
                      className={`nav-pill-3d ${
                        isClicked ? 'click-3d-anim' : ''
                      } relative z-10 flex items-center gap-2 px-3 lg:px-4 py-2 rounded-lg text-xs lg:text-[13px] font-semibold whitespace-nowrap ${
                        isActive
                          ? 'text-white'
                          : 'text-slate-200 hover:text-white'
                      }`}
                    >

                      <Icon
                        style={{ animationDelay: `${index * 0.35}s` }}
                        className={`w-4 h-4 shrink-0 icon-idle-anim ${item.iconColor}`}
                      />

                      <span className="hidden xl:inline">
                        {item.label}
                      </span>

                      <span className="xl:hidden">
                        {item.shortLabel}
                      </span>

                      {isActive && (
                        <span className={`w-1.5 h-1.5 rounded-full ${item.dotColor} animate-ping`} />
                      )}

                    </Link>
                  );
                })}

              </div>

              {/* PROFILE / LOGIN / MOBILE */}
              <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">

                {isLoggedIn ? (

                  <div className="relative" ref={profileRef}>

                    <button
                      type="button"
                      onClick={() => setProfileOpen((prev) => !prev)}
                      aria-label="Profile Menu"
                      className="nav-pill-3d flex items-center gap-1.5 p-1 sm:pr-2.5 rounded-full bg-slate-900 hover:bg-slate-800 border border-white/15 text-white transition-all"
                    >

                      <div className="relative w-7 h-7 sm:w-8 sm:h-8 rounded-full p-[1.5px] bg-gradient-to-tr from-cyan-400 via-fuchsia-500 to-amber-400">

                        <img
                          src={AVATAR_SVG}
                          alt="Profile"
                          className="w-full h-full rounded-full object-cover bg-slate-950"
                        />

                        <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-slate-950 animate-pulse" />

                      </div>

                      <ChevronDown
                        className={`hidden sm:block w-3.5 h-3.5 text-slate-300 transition-transform duration-200 ${
                          profileOpen ? 'rotate-180 text-cyan-300' : ''
                        }`}
                      />

                    </button>

                    {profileOpen && (

                      <div className="menu-3d-anim absolute right-0 mt-2.5 w-52 rounded-2xl bg-slate-900 border border-white/20 shadow-[0_24px_50px_rgba(0,0,0,0.85)] p-2 z-50">

                        <div className="px-3 py-2 mb-1 rounded-xl bg-white/[0.04] border border-white/10">

                          <p className="text-xs font-bold text-white">
                            Student Profile
                          </p>

                          <p className="text-[11px] text-cyan-300 font-medium">
                            Campus Verse Member
                          </p>

                        </div>

                        {/* PROFILE */}
                        <Link
                          href="/profile"
                          onClick={() => {
                            setProfileOpen(false);
                            handleNavigate('/profile', 'profile');
                          }}
                          className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-slate-100 hover:text-white hover:bg-cyan-500/20 transition-colors"
                        >

                          <User className="w-4 h-4 text-cyan-300" />

                          <span>My Profile</span>

                        </Link>

                        {/* LOGOUT */}
                        <button
                          type="button"
                          onClick={handleLogout}
                          className="w-full flex items-center gap-2.5 px-3 py-2.5 mt-1 rounded-xl text-xs sm:text-sm font-medium text-rose-300 hover:text-white hover:bg-rose-500/20 transition-colors"
                        >

                          <LogOut className="w-4 h-4 text-rose-400" />

                          <span>Logout</span>

                        </button>

                      </div>

                    )}

                  </div>

                ) : (

                  <Link
                    href="/login"
                    onClick={() => handleNavigate('/login', 'login')}
                    className="nav-pill-3d inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-cyan-500 via-fuchsia-500 to-amber-500 shadow-lg"
                  >

                    <LogIn className="w-3.5 h-3.5 sm:w-4 sm:h-4" />

                    <span>Login</span>

                  </Link>

                )}

                {/* MOBILE BUTTON */}
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((prev) => !prev)}
                  aria-label="Toggle Mobile Menu"
                  className="md:hidden p-1.5 sm:p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/15 text-white transition-transform active:scale-90"
                >

                  {mobileMenuOpen ? (
                    <X className="w-4 h-4 sm:w-5 sm:h-5 text-rose-400" />
                  ) : (
                    <Menu className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-300 icon-idle-anim" />
                  )}

                </button>

              </div>

            </div>

          </nav>
        </div>

        {/* MOBILE DROPDOWN */}
        {mobileMenuOpen && (

          <div className="md:hidden menu-3d-anim mt-2 w-full max-w-7xl mx-auto rounded-2xl p-[1.5px] rainbow-frame shadow-[0_20px_50px_rgba(0,0,0,0.85)]">

            <div className="rounded-[15px] bg-slate-950 p-2.5 max-h-[75vh] overflow-y-auto flex flex-col gap-1.5">

              {NAV_ITEMS.map((item, idx) => {

                const Icon = item.icon;
                const isActive = activeTab === item.id;
                const isClicked = clickedId === item.id;

                return (

                  <Link
                    key={item.id}
                    href={item.path}
                    onClick={() => handleNavigate(item.path, item.id)}
                    className={`${
                      isClicked ? 'click-3d-anim' : ''
                    } flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                      isActive
                        ? `bg-gradient-to-r ${item.activeBg} border ${item.borderGlow} text-white`
                        : 'bg-white/[0.04] hover:bg-white/[0.1] text-slate-100'
                    }`}
                  >

                    <div className="flex items-center gap-3 min-w-0">

                      <div className="p-2 rounded-lg bg-slate-900 border border-white/10 shrink-0">

                        <Icon
                          style={{ animationDelay: `${idx * 0.25}s` }}
                          className={`w-4 h-4 icon-idle-anim ${item.iconColor}`}
                        />

                      </div>

                      <span className="text-white truncate">
                        {item.label}
                      </span>

                    </div>

                    <span className={`w-2 h-2 rounded-full ${item.dotColor} shrink-0`} />

                  </Link>

                );

              })}

            </div>

          </div>

        )}

      </header>
    </>
  );
}
