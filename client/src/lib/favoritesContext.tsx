import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import { favoritesStorage, EventFavorites } from "./localStorage";

interface FavoritesContextType {
  favorites: EventFavorites;
  favoriteCount: number;
  toggleFavorite: (eventId: string) => void;
  isFavorite: (eventId: string) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType | null>(null);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<EventFavorites>({});

  useEffect(() => {
    setFavorites(favoritesStorage.get());
  }, []);

  const toggleFavorite = useCallback((eventId: string) => {
    favoritesStorage.toggle(eventId);
    setFavorites(favoritesStorage.get());
  }, []);

  const isFavorite = useCallback((eventId: string) => {
    return favorites[eventId] || false;
  }, [favorites]);

  const favoriteCount = Object.values(favorites).filter(Boolean).length;

  return (
    <FavoritesContext.Provider value={{ favorites, favoriteCount, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }
  return context;
}
