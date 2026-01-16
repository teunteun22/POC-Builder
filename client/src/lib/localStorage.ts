const STORAGE_KEYS = {
  INVENTORY_OVERRIDES: 'sizehunter_inventory_overrides',
  COMMUNITY_POSTS: 'sizehunter_community_posts',
  CHAT_MESSAGES: 'sizehunter_chat_messages',
  EVENT_FAVORITES: 'sizehunter_event_favorites',
} as const;

export interface InventoryOverride {
  quantity: number;
  salePrice?: number;
  discountRate?: number;
  updatedAt: string;
}

export interface InventoryOverrides {
  [outletId: string]: {
    [productId: string]: {
      [size: string]: InventoryOverride;
    };
  };
}

export interface CommunityPost {
  id: string;
  title: string;
  tag: '재고제보' | '득템인증' | '세일정보';
  content: string;
  outletId?: string;
  outletName?: string;
  brand?: string;
  size?: string;
  stockQty?: number;
  author: string;
  createdAt: string;
  comments: PostComment[];
}

export interface PostComment {
  id: string;
  content: string;
  author: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  author: string;
  content: string;
  createdAt: string;
  isMe: boolean;
}

export interface EventFavorites {
  [eventId: string]: boolean;
}

function getItem<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function setItem<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('Failed to save to localStorage:', e);
  }
}

export const inventoryStorage = {
  get: (): InventoryOverrides => getItem(STORAGE_KEYS.INVENTORY_OVERRIDES, {}),
  set: (overrides: InventoryOverrides) => setItem(STORAGE_KEYS.INVENTORY_OVERRIDES, overrides),
  
  updateItem: (outletId: string, productId: string, size: string, data: InventoryOverride) => {
    const current = inventoryStorage.get();
    if (!current[outletId]) current[outletId] = {};
    if (!current[outletId][productId]) current[outletId][productId] = {};
    current[outletId][productId][size] = data;
    inventoryStorage.set(current);
  },
  
  getQuantity: (outletId: string, productId: string, size: string): number | undefined => {
    const current = inventoryStorage.get();
    return current[outletId]?.[productId]?.[size]?.quantity;
  },
  
  clear: () => setItem(STORAGE_KEYS.INVENTORY_OVERRIDES, {}),
};

export const postsStorage = {
  get: (): CommunityPost[] => getItem(STORAGE_KEYS.COMMUNITY_POSTS, []),
  set: (posts: CommunityPost[]) => setItem(STORAGE_KEYS.COMMUNITY_POSTS, posts),
  
  add: (post: Omit<CommunityPost, 'id' | 'createdAt' | 'comments'>) => {
    const posts = postsStorage.get();
    const newPost: CommunityPost = {
      ...post,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      comments: [],
    };
    posts.unshift(newPost);
    postsStorage.set(posts);
    return newPost;
  },
  
  addComment: (postId: string, content: string, author: string) => {
    const posts = postsStorage.get();
    const post = posts.find(p => p.id === postId);
    if (post) {
      post.comments.push({
        id: Date.now().toString(),
        content,
        author,
        createdAt: new Date().toISOString(),
      });
      postsStorage.set(posts);
    }
  },
};

export const chatStorage = {
  get: (): ChatMessage[] => getItem(STORAGE_KEYS.CHAT_MESSAGES, []),
  set: (messages: ChatMessage[]) => setItem(STORAGE_KEYS.CHAT_MESSAGES, messages),
  
  add: (content: string, author: string, isMe: boolean) => {
    const messages = chatStorage.get();
    messages.push({
      id: Date.now().toString(),
      content,
      author,
      createdAt: new Date().toISOString(),
      isMe,
    });
    chatStorage.set(messages);
  },
};

export const favoritesStorage = {
  get: (): EventFavorites => getItem(STORAGE_KEYS.EVENT_FAVORITES, {}),
  set: (favorites: EventFavorites) => setItem(STORAGE_KEYS.EVENT_FAVORITES, favorites),
  
  toggle: (eventId: string) => {
    const favorites = favoritesStorage.get();
    favorites[eventId] = !favorites[eventId];
    favoritesStorage.set(favorites);
    return favorites[eventId];
  },
  
  isFavorite: (eventId: string): boolean => {
    return favoritesStorage.get()[eventId] || false;
  },
  
  count: (): number => {
    return Object.values(favoritesStorage.get()).filter(Boolean).length;
  },
};
