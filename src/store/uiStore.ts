export type Section = 'home' | 'about' | 'education' | 'experience' | 'portfolio' | 'skills' | 'achievements' | 'contact';

let activeSection: Section = 'home';
const listeners = new Set<(section: Section) => void>();

export const uiStore = {
  get: () => activeSection,
  set: (section: Section) => {
    if (activeSection !== section) {
      activeSection = section;
      listeners.forEach((listener) => listener(section));
    }
  },
  subscribe: (listener: (section: Section) => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};
