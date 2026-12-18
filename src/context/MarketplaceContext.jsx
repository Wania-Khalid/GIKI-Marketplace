import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { createItem, getCategories, getItems } from '../api/marketplace';

const MarketplaceContext = createContext();

export function MarketplaceProvider({ children }) {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categoriesError, setCategoriesError] = useState('');
  const [itemsLoading, setItemsLoading] = useState(false);
  const [itemsError, setItemsError] = useState('');
  const [savedItemIds, setSavedItemIds] = useState(() => {
    const saved = localStorage.getItem('giki_mart_saved_ids');
    return saved ? JSON.parse(saved) : [];
  });
  const [searchTerm, setSearchTerm] = useState('');
  const itemsRequestId = useRef(0);

  const loadCategories = useCallback(async () => {
    setCategoriesLoading(true);
    setCategoriesError('');
    try {
      setCategories(await getCategories());
    } catch (error) {
      setCategoriesError(error.message);
    } finally {
      setCategoriesLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  useEffect(() => {
    localStorage.setItem('giki_mart_saved_ids', JSON.stringify(savedItemIds));
  }, [savedItemIds]);

  const loadItems = async (categorySlug) => {
    const requestId = ++itemsRequestId.current;
    setItemsLoading(true);
    setItemsError('');

    try {
      const result = await getItems(categorySlug);
      if (requestId === itemsRequestId.current) setItems(result);
      return result;
    } catch (error) {
      if (requestId === itemsRequestId.current) setItemsError(error.message);
      return null;
    } finally {
      if (requestId === itemsRequestId.current) setItemsLoading(false);
    }
  };

  const addItem = async (newItem) => {
    const result = await createItem(newItem);
    if (result.item_id === undefined || result.item_id === null) {
      throw new Error('The marketplace API did not return the new listing ID.');
    }
    return String(result.item_id);
  };

  const toggleSaveItem = (id, e) => {
    if (e) e.stopPropagation();
    setSavedItemIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const isItemSaved = (id) => savedItemIds.includes(id);

  return (
    <MarketplaceContext.Provider
      value={{
        items,
        categories,
        categoriesLoading,
        categoriesError,
        loadCategories,
        itemsLoading,
        itemsError,
        loadItems,
        addItem,
        savedItemIds,
        toggleSaveItem,
        isItemSaved,
        searchTerm,
        setSearchTerm
      }}
    >
      {children}
    </MarketplaceContext.Provider>
  );
}

export function useMarketplace() {
  const context = useContext(MarketplaceContext);
  if (!context) {
    throw new Error('useMarketplace must be used within a MarketplaceProvider');
  }
  return context;
}
