export const asset = (path = '') => {
  const base = import.meta.env.BASE_URL || '/';
  const clean = String(path).replace(/^\/+/, '');
  return `${base}${clean}`;
};

export const absoluteUrl = (path = '') => {
  const base = 'https://www.yuxin.run/the-life-i-walked-through/';
  return `${base}${String(path).replace(/^\/+/, '')}`;
};
