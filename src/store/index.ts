import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { VibeType, RestaurantCard, UserProfile, RoomState } from '@/types'

interface AppState {
  // Onboarding
  hasCompletedOnboarding: boolean
  setOnboardingComplete: () => void
  
  // User Profile
  userProfile: UserProfile | null
  setUserProfile: (profile: UserProfile) => void
  updateDietaryRestrictions: (restrictions: string[]) => void
  updateSpiceLevel: (level: number) => void
  updateSweetLevel: (level: number) => void
  updateFavoriteCuisines: (cuisines: string[]) => void
  updateDislikedCuisines: (cuisines: string[]) => void
  
  // Location
  userLocation: { lat: number; lng: number } | null
  setUserLocation: (loc: { lat: number; lng: number } | null) => void
  locationDenied: boolean
  setLocationDenied: (denied: boolean) => void
  
  // Vibe & Filters
  currentVibe: VibeType
  setCurrentVibe: (vibe: VibeType) => void
  selectedCategory: string | null
  setSelectedCategory: (category: string | null) => void
  budgetCap: number
  setBudgetCap: (budget: number) => void
  radiusM: number
  setRadiusM: (radius: number) => void
  
  // Cards & Swipes
  cards: RestaurantCard[]
  setCards: (cards: RestaurantCard[]) => void
  addCards: (cards: RestaurantCard[]) => void
  currentCardIndex: number
  setCurrentCardIndex: (index: number) => void
  likedCards: RestaurantCard[]
  addLikedCard: (card: RestaurantCard) => void
  removeLikedCard: (id: string) => void
  
  // Room (Multi-player)
  roomState: RoomState | null
  setRoomState: (state: RoomState | null) => void
  
  // UI State
  isLoading: boolean
  setIsLoading: (loading: boolean) => void
  error: string | null
  setError: (error: string | null) => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      // Onboarding
      hasCompletedOnboarding: false,
      setOnboardingComplete: () => set({ hasCompletedOnboarding: true }),
      
      // User Profile
      userProfile: null,
      setUserProfile: (profile) => set({ userProfile: profile }),
      updateDietaryRestrictions: (restrictions) => 
        set((state) => ({
          userProfile: state.userProfile 
            ? { ...state.userProfile, dietary_restrictions: restrictions }
            : null
        })),
      updateSpiceLevel: (level) =>
        set((state) => ({
          userProfile: state.userProfile
            ? { ...state.userProfile, spice_level: level }
            : null
        })),
      updateSweetLevel: (level) =>
        set((state) => ({
          userProfile: state.userProfile
            ? { ...state.userProfile, sweet_level: level }
            : null
        })),
      updateFavoriteCuisines: (cuisines) =>
        set((state) => ({
          userProfile: state.userProfile
            ? { ...state.userProfile, favorite_cuisines: cuisines }
            : null
        })),
      updateDislikedCuisines: (cuisines) =>
        set((state) => ({
          userProfile: state.userProfile
            ? { ...state.userProfile, disliked_cuisines: cuisines }
            : null
        })),
      
      // Location
      userLocation: null,
      setUserLocation: (loc) => set({ userLocation: loc }),
      locationDenied: false,
      setLocationDenied: (denied) => set({ locationDenied: denied }),
      
      // Vibe & Filters
      currentVibe: VibeType.CHILL,
      setCurrentVibe: (vibe) => set({ currentVibe: vibe }),
      selectedCategory: null,
      setSelectedCategory: (category) => set({ selectedCategory: category }),
      budgetCap: 100,
      setBudgetCap: (budget) => set({ budgetCap: budget }),
      radiusM: 2000,
      setRadiusM: (radius) => set({ radiusM: radius }),
      
      // Cards & Swipes
      cards: [],
      setCards: (cards) => set({ cards, currentCardIndex: 0 }),
      addCards: (newCards) => set((state) => ({ cards: [...state.cards, ...newCards] })),
      currentCardIndex: 0,
      setCurrentCardIndex: (index) => set({ currentCardIndex: index }),
      likedCards: [],
      addLikedCard: (card) => set((state) => ({ 
        likedCards: [...state.likedCards, card] 
      })),
      removeLikedCard: (id) => set((state) => ({
        likedCards: state.likedCards.filter(c => c.id !== id)
      })),
      
      // Room
      roomState: null,
      setRoomState: (state) => set({ roomState: state }),
      
      // UI State
      isLoading: false,
      setIsLoading: (loading) => set({ isLoading: loading }),
      error: null,
      setError: (error) => set({ error }),
    }),
    {
      name: 'vibecheck-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        hasCompletedOnboarding: state.hasCompletedOnboarding,
        userProfile: state.userProfile,
        likedCards: state.likedCards,
        currentVibe: state.currentVibe,
        budgetCap: state.budgetCap,
        radiusM: state.radiusM,
      }),
    }
  )
)
