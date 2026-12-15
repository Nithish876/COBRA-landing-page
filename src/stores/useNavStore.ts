import { create } from 'zustand';
import type { NavState, ActiveModal, PageType } from '../types';

export const PATH_ONLY_PAGES: PageType[] = [
  'elno-privacy',
  'privacy-policy',
  'elno-t&c',
  'elnoo-t&c',
  'terms-and-conditions',
  'elno-account-deletion',
  'delete-account',
];

export const VALID_PAGES: PageType[] = [
  'home',
  'services',
  'products',
  'modules',
  'security',
  'privacy',
  'about',
  'contact',
  'elno-privacy',
  'privacy-policy',
  'elno-t&c',
  'elnoo-t&c',
  'terms-and-conditions',
  'elno-account-deletion',
  'delete-account',
];

function safeDecodePath(rawPath: string): string {
  try {
    return decodeURIComponent(rawPath);
  } catch {
    return rawPath;
  }
}

export function resolvePageFromLocation(): PageType {
  if (typeof window === 'undefined') return 'home';

  const decodedPath = safeDecodePath(window.location.pathname)
    .replace(/\/+$/, '')
    .toLowerCase();

  if (decodedPath && decodedPath !== '') {
    const segment = decodedPath.replace(/^\//, '');
    if (segment === 'elno-tc') return 'elno-t&c';
    if (VALID_PAGES.includes(segment as PageType)) {
      return segment as PageType;
    }
  }

  const decodedHash = safeDecodePath(window.location.hash)
    .replace('#', '')
    .toLowerCase();
  if (decodedHash) {
    if (decodedHash === 'elno-tc') return 'elno-t&c';
    if (VALID_PAGES.includes(decodedHash as PageType)) {
      return decodedHash as PageType;
    }
  }

  return 'home';
}

function syncBrowserUrl(page: PageType) {
  if (typeof window === 'undefined') return;

  if (PATH_ONLY_PAGES.includes(page)) {
    const targetPath = `/${page}`;
    const currentDecodedPath = safeDecodePath(window.location.pathname).toLowerCase();
    if (currentDecodedPath !== targetPath || window.location.hash) {
      window.history.pushState({ page }, '', targetPath);
    }
  } else {
    const targetHash = page;
    if (window.location.pathname !== '/') {
      window.history.pushState({ page }, '', `/#${targetHash}`);
    } else if (window.location.hash.replace('#', '') !== targetHash) {
      window.location.hash = targetHash;
    }
  }
}

const initialPage = resolvePageFromLocation();

export const useNavStore = create<NavState>((set, get) => ({
  activeItem: initialPage,
  currentPage: initialPage,
  pageHistory: [initialPage],
  activeModal: null,
  isMobileMenuOpen: false,

  setCurrentPage: (page: PageType, pushToHistory = true) => {
    const { currentPage, pageHistory } = get();
    if (currentPage === page) return;
    const newHistory = pushToHistory ? [...pageHistory, page] : pageHistory;
    set({
      currentPage: page,
      activeItem: page,
      pageHistory: newHistory,
    });
    if (pushToHistory) {
      syncBrowserUrl(page);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  goBack: () => {
    const { pageHistory } = get();
    let targetPage: PageType = 'home';
    let newHistory: PageType[] = ['home'];

    if (pageHistory.length > 1) {
      newHistory = [...pageHistory];
      newHistory.pop(); // remove current page
      targetPage = newHistory[newHistory.length - 1];
    }

    set({
      currentPage: targetPage,
      activeItem: targetPage,
      pageHistory: newHistory,
    });

    syncBrowserUrl(targetPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  setActiveItem: (item: string) => set({ activeItem: item }),
  openModal: (modal: ActiveModal) => set({ activeModal: modal }),
  closeModal: () => set({ activeModal: null }),
  toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
}));
