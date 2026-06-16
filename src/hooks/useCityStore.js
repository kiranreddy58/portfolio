import { create } from 'zustand'

const useCityStore = create((set, get) => ({
  // City state
  cityEntered: false,
  cameraMode: 'landing', // 'landing' | 'entering' | 'scroll' | 'focused' | 'tour'
  selectedBuilding: null,
  visitedDistricts: new Set(),
  cityBrightness: 0,
  totalDistricts: 8,
  
  // Theme state
  theme: 'dark', // 'dark' | 'light'
  
  // Scroll Tour state
  scrollIndex: 0,
  scrollProgress: 0,
  isProgrammaticScroll: false,
  
  // Drone state
  droneMessage: '',
  droneVisible: false,
  droneClickCount: 0,
  
  // Terminal
  terminalOpen: false,
  
  // Tour
  tourActive: false,
  tourStep: 0,
  
  // Easter eggs
  easterEggMessage: '',
  easterEggVisible: false,
  
  // Actions
  enterCity: () => set({ cityEntered: true, cameraMode: 'entering' }),
  
  setCameraMode: (mode) => set({ cameraMode: mode }),
  
  toggleTheme: () => set(s => ({ theme: s.theme === 'dark' ? 'light' : 'dark' })),
  
  selectBuilding: (building) => set({ selectedBuilding: building, cameraMode: 'scroll' }),
  
  deselectBuilding: () => set({ selectedBuilding: null, cameraMode: 'scroll' }),
  
  setScrollProgress: (progress) => set({ scrollProgress: progress }),
  
  setProgrammaticScroll: (val) => set({ isProgrammaticScroll: val }),
  
  setScrollIndex: (index) => {
    set({ scrollIndex: index })
    
    // Auto-visit district based on scroll index (38 waypoints mapping to districts)
    const districtsMap = [
      null,                    // 0: overview
      'education',             // 1: sasi
      'education',             // 2: anits
      // 3 to 21: 19 skill nodes
      'skills', 'skills', 'skills', 'skills', 'skills', 'skills', 'skills', 'skills', 'skills', 'skills', 'skills', 'skills', 'skills', 'skills', 'skills', 'skills', 'skills', 'skills', 'skills',
      'software-dev',          // 22: quiz-platform
      'software-dev',          // 23: elearning-portal
      'software-dev',          // 24: chat-app
      'ai-research',           // 25: predictive-maintenance
      'ai-research',           // 26: studybrain
      'ai-research',           // 27: ai-music-remix
      'ai-research',           // 28: tourist-safety
      'experience',            // 29: codetech
      'experience',            // 30: ibm-skillsbuild
      'subway',                // 31: subway (Timeline Subway)
      'certification-highway', // 32: ibm-ai
      'certification-highway', // 33: google-docai
      'certification-highway', // 34: google-genai
      'certification-highway', // 35: google-ml
      'achievement-stadium',   // 36: achievement-stadium
      'ai-core',               // 37: ai-core
    ]
    const districtId = districtsMap[index]
    if (districtId) {
      get().visitDistrict(districtId)
    }
  },
  
  visitDistrict: (id) => {
    const visited = new Set(get().visitedDistricts)
    if (!visited.has(id)) {
      visited.add(id)
      const brightness = visited.size / get().totalDistricts
      set({ visitedDistricts: visited, cityBrightness: brightness })
      
      // Check if all districts visited
      if (visited.size === get().totalDistricts) {
        get().showEasterEgg('🌟 City Fully Illuminated — Explorer Badge Earned!')
      }
    }
  },
  
  showDroneMessage: (msg) => {
    set({ droneMessage: msg, droneVisible: true })
    setTimeout(() => set({ droneVisible: false }), 5000)
  },
  
  clickDrone: () => {
    const count = get().droneClickCount + 1
    set({ droneClickCount: count })
    if (count === 5) {
      get().showEasterEgg('🏆 Achievement Unlocked: Curious Recruiter!')
    }
  },
  
  toggleTerminal: () => set(s => ({ terminalOpen: !s.terminalOpen })),
  
  startTour: () => set({ tourActive: true, tourStep: 0, cameraMode: 'tour' }),
  stopTour: () => set({ tourActive: false, tourStep: 0, cameraMode: 'scroll' }),
  nextTourStep: () => set(s => ({ tourStep: s.tourStep + 1 })),
  
  showEasterEgg: (msg) => {
    set({ easterEggMessage: msg, easterEggVisible: true })
    setTimeout(() => set({ easterEggVisible: false }), 4000)
  },
}))

export default useCityStore
