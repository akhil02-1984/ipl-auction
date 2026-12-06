import { create } from 'zustand'

export interface AuctionState {
  roomCode: string | null
  setRoomCode: (code: string | null) => void
  is3D: boolean
  setIs3D: (v: boolean) => void
}

export const useAuctionStore = create<AuctionState>((set) => ({
  roomCode: null,
  setRoomCode: (code) => set({ roomCode: code }),
  is3D: true,
  setIs3D: (v) => set({ is3D: v }),
}))