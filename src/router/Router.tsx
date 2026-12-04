import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

interface RouterContextValue {
  path: string;
  navigate: (to: string, options?: { scrollTop?: boolean }) => void;
}

const RouterContext = createContext<RouterContextValue>({
  path: '/',
  navigate: () => {},
});

const CANONICAL_REDIRECTS: Record<string, string> = {
  '/invoice-generator-pdf': '/pdf-invoice-generator',
  '/freelance-invoice-generator': '/invoice-generator-for-freelancers',
};

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const clean = pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  return CANONICAL_REDIRECTS[clean] ?? clean;
}

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [path, setPath] = useState<string>(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const raw = window.location.pathname;
    const canonical = normalizePath(raw);
    if (raw !== canonical) {
      window.history.replaceState({}, '', `${canonical}${window.location.search}${window.location.hash}`);
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      const next = normalizePath(window.location.pathname);
      if (window.location.pathname !== next) {
        window.history.replaceState({}, '', `${next}${window.location.search}${window.location.hash}`);
      }
      setPath(next);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string, options?: { scrollTop?: boolean }) => {
    const [rawPath, hash] = to.split('#');
    const nextPath = normalizePath(rawPath || '/');
    const fullUrl = hash ? `${nextPath}#${hash}` : nextPath;

    if (
      normalizePath(window.location.pathname) !== nextPath ||
      window.location.hash !== (hash ? `#${hash}` : '')
    ) {
      window.history.pushState({}, '', fullUrl);
    }
    setPath(nextPath);

    if (hash) {
      window.setTimeout(() => {
        const target = document.getElementById(hash);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else if (options?.scrollTop !== false) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return <RouterContext.Provider value={{ path, navigate }}>{children}</RouterContext.Provider>;
};

export function useRouter() {
  return useContext(RouterContext);
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
}

export const Link: React.FC<LinkProps> = ({ to, onClick, children, ...rest }) => {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (
      e.defaultPrevented ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      rest.target === '_blank'
    ) {
      return;
    }
    e.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
};
