import React, { useState } from 'react';
import { Menu, X, LogOut, User as UserIcon } from 'lucide-react';
import { NavPage } from '../types/chemistry';
import { User } from '@supabase/supabase-js';

interface NavbarProps {
  activePage: NavPage;
  onNavigate: (page: NavPage) => void;
  user: User | null;
  onSignIn: () => void;
  onSignOut: () => void;
}

const NAV_ITEMS: { id: NavPage; label: string }[] = [
  { id: NavPage.Home, label: 'Ana səhifə' },
  { id: NavPage.Game, label: 'Formula qur' },
  { id: NavPage.Learn, label: 'Valentliyi öyrən' },
  { id: NavPage.Analyzer, label: 'Formulanı analiz et' },
  { id: NavPage.Progress, label: 'Nailiyyətlərim' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigate,
  user,
  onSignIn,
  onSignOut,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (page: NavPage) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  const displayName =
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    user?.email?.split('@')[0] ||
    'İstifadəçi';

  const avatarUrl = user?.user_metadata?.avatar_url || user?.user_metadata?.picture;

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070B19]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleSelect(NavPage.Home)}
          className="font-display flex items-center gap-2.5 text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <circle cx="14" cy="14" r="4.2" fill="#22D3EE" />
            <ellipse
              cx="14"
              cy="14"
              rx="11.5"
              ry="5.2"
              stroke="#A78BFA"
              strokeWidth="1.6"
              transform="rotate(35 14 14)"
            />
            <ellipse
              cx="14"
              cy="14"
              rx="11.5"
              ry="5.2"
              stroke="#2DD4BF"
              strokeWidth="1.6"
              transform="rotate(-35 14 14)"
            />
          </svg>
          <span>MolekulLab</span>
        </button>

        {/* Zone 2: Navigation Links */}
        <nav
          className="hidden lg:flex items-center gap-5"
          aria-label="Əsas menyu"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400 ${
                  isActive
                    ? 'text-cyan-300'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-gradient-to-r from-cyan-400 to-violet-400" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Auth & Action Buttons */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* User Auth Section (Desktop) */}
          {user ? (
            <div className="hidden sm:flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-2.5 py-1.5">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={displayName}
                  className="h-7 w-7 rounded-full border border-cyan-400/40 object-cover"
                />
              ) : (
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-cyan-500/20 text-cyan-300">
                  <UserIcon className="h-4 w-4" />
                </div>
              )}
              <span className="max-w-[110px] truncate text-xs font-medium text-slate-200">
                {displayName}
              </span>
              <button
                type="button"
                onClick={onSignOut}
                title="Hesabdan çıxış"
                className="ml-1 inline-flex h-6 w-6 items-center justify-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-rose-300 transition-colors"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onSignIn}
              className="hidden sm:inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-white/20 hover:border-cyan-400/40 focus-visible:outline-2 focus-visible:outline-cyan-400"
            >
              <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span>Google ilə daxil ol</span>
            </button>
          )}

          {/* Primary Action Button */}
          <button
            type="button"
            onClick={() => handleSelect(NavPage.Game)}
            className="hidden sm:inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-cyan-400 to-teal-400 px-3.5 py-1.5 text-xs font-semibold text-slate-950 shadow-md shadow-cyan-500/20 transition hover:brightness-105 whitespace-nowrap shrink-0"
          >
            Oyuna başla
          </button>

          {/* Mobile Drawer Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 hover:bg-white/10 lg:hidden"
            aria-label={mobileOpen ? 'Menyunu bağla' : 'Menyunu aç'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0B1024]/95 px-4 py-3 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobil menyu">
            {/* Mobile Auth Button */}
            {user ? (
              <div className="mb-2 flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-2.5">
                <div className="flex items-center gap-2.5">
                  {avatarUrl ? (
                    <img
                      src={avatarUrl}
                      alt={displayName}
                      className="h-8 w-8 rounded-full border border-cyan-400/40 object-cover"
                    />
                  ) : (
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-500/20 text-cyan-300">
                      <UserIcon className="h-4 w-4" />
                    </div>
                  )}
                  <div className="flex flex-col">
                    <span className="text-xs font-medium text-white">{displayName}</span>
                    <span className="text-[10px] text-slate-400 truncate max-w-[180px]">{user.email}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onSignOut();
                    setMobileOpen(false);
                  }}
                  className="flex items-center gap-1 rounded-lg bg-rose-500/20 px-2.5 py-1 text-xs text-rose-300"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Çıxış</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onSignIn();
                  setMobileOpen(false);
                }}
                className="mb-2 flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/10 py-2 text-sm font-medium text-white transition hover:bg-white/20"
              >
                <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                <span>Google ilə daxil ol</span>
              </button>
            )}

            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-cyan-400/15 text-cyan-200'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleSelect(NavPage.Game)}
              className="mt-2 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-400 px-4 py-2.5 text-center text-sm font-semibold text-slate-950"
            >
              Oyuna başla
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
