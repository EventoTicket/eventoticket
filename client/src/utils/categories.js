export const CATEGORIES = [
  { value: 'concert', label: 'Concert' },
  { value: 'party', label: 'Soirée' },
  { value: 'festival', label: 'Festival' },
  { value: 'show', label: 'Spectacle' },
  { value: 'conference', label: 'Conférence' },
]

export const categoryLabel = (value) =>
  CATEGORIES.find((category) => category.value === value)?.label ?? value
