// Utility functions

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('he-IL');
};

export const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};
