export const categories = {
  childhood: { label: '乡土童年', color: '#8A6E4B', soft: '#EFE8DA' },
  family: { label: '父母与家', color: '#A35D45', soft: '#F1E0D8' },
  school: { label: '求学岁月', color: '#5B7A8C', soft: '#E3EAEE' },
  drift: { label: '漂泊谋生', color: '#6E695F', soft: '#E9E5DE' },
  code: { label: '转行之路', color: '#4F6E63', soft: '#E2EAE5' },
  career: { label: '职场十年', color: '#52667A', soft: '#E4E8EE' },
  home: { label: '成家与创业', color: '#9B6B5C', soft: '#F0E3DE' }
};

export const categoryList = Object.entries(categories).map(([key, value]) => ({
  key,
  ...value
}));
