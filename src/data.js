const categoryStyles = {
  books: {
    shortName: 'Books',
    description: 'Textbooks, course books, and study guides',
    icon: 'BookOpen',
    color: '#3B82F6',
    bgLight: '#EFF6FF'
  },
  electronics: {
    shortName: 'Electronics',
    description: 'Electronics and technology',
    icon: 'Laptop',
    color: '#0EA5E9',
    bgLight: '#F0F9FF'
  },
  clothing: {
    shortName: 'Clothing',
    description: 'Clothing and accessories',
    icon: 'Shirt',
    color: '#F97316',
    bgLight: '#FFF7ED'
  },
  furniture: {
    shortName: 'Furniture',
    description: 'Furniture and home essentials',
    icon: 'Home',
    color: '#10B981',
    bgLight: '#ECFDF5'
  }
};

export function normalizeCategory(category) {
  const slug = String(category.slug);
  const style = categoryStyles[slug] || {
    shortName: category.name,
    description: `Items in ${category.name}`,
    icon: 'Grid',
    color: '#4D7BF3',
    bgLight: '#EFF6FF'
  };

  return {
    ...style,
    apiId: Number(category.id),
    id: slug,
    name: category.name,
    slug
  };
}

export function normalizeItem(item) {
  const categoryId = String(item.category_slug || item.category_id);
  const createdAt = item.created_at || '';

  return {
    id: String(item.id),
    title: item.title,
    description: item.description,
    price: Number(item.price),
    categoryId,
    categoryName: item.category_name,
    condition: item.condition,
    isNew: item.condition === 'New',
    createdAt,
    timeAgo: createdAt,
    seller: {
      name: item.seller_name,
      contact: item.seller_contact
    }
  };
}
