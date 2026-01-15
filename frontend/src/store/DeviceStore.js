import { create } from 'zustand'

const useDeviceStore = create((set) => ({
  bridges: [],
  
  setBridges: (bridges) => set({ bridges: bridges }),
  addBridge: (bridge) => set((state) => ({ bridges: [...state.bridges, bridge] })),
  updateBridge: (bridge) => set((state) => ({ bridges: [...state.bridges.filter((b) => b.id !== bridge.id), bridge] })),
  
  selectedBridge: null,
  setSelectedBridge: (bridge) => set({ selectedBridge: bridge }),

  selectedBridgeData: [],
  setSelectedBridgeData: (data) => set({ selectedBridgeData: data }),

}))

export default useDeviceStore;
