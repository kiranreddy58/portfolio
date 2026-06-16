import { useEffect, useState, useRef } from 'react'
import useCityStore from '../../hooks/useCityStore'
import { SCROLL_WAYPOINTS } from '../../utils/cityLayout'

export default function ScrollContainer() {
  const scrollIndex = useCityStore(s => s.scrollIndex)
  const setScrollIndex = useCityStore(s => s.setScrollIndex)
  const selectBuilding = useCityStore(s => s.selectBuilding)
  const deselectBuilding = useCityStore(s => s.deselectBuilding)
  const cityEntered = useCityStore(s => s.cityEntered)
  
  const [vHeight, setVHeight] = useState(window.innerHeight)

  // Track window resize to prevent 100vh vs window.innerHeight mismatches
  useEffect(() => {
    const handleResize = () => {
      setVHeight(window.innerHeight)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Listen to window scroll events to update scrollIndex and scrollProgress
  useEffect(() => {
    if (!cityEntered) return

    const handleScroll = () => {
      // Ignore scroll events during programmatic scrollTo transitions
      if (useCityStore.getState().isProgrammaticScroll) return
      
      const scrollTop = window.scrollY
      const height = vHeight || 1
      const progress = Math.min(
        SCROLL_WAYPOINTS.length - 1,
        Math.max(0, scrollTop / height)
      )
      
      // Update continuous scroll progress for smooth camera tracking
      useCityStore.getState().setScrollProgress(progress)
      
      const index = Math.min(
        SCROLL_WAYPOINTS.length - 1,
        Math.max(0, Math.round(progress))
      )
      
      if (index !== scrollIndex) {
        setScrollIndex(index)
        const waypoint = SCROLL_WAYPOINTS[index]
        if (waypoint.building) {
          selectBuilding(waypoint.building)
        } else {
          deselectBuilding()
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    
    // Initial call to align on enter
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [cityEntered, scrollIndex, setScrollIndex, selectBuilding, deselectBuilding, vHeight])

  if (!cityEntered) return null

  // Render dummy height divs to enable browser scrolling
  // Using relative position so it naturally determines body height with no absolute bugs
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: `${SCROLL_WAYPOINTS.length * vHeight}px`,
        pointerEvents: 'none',
        zIndex: 50,
      }}
    >
      {SCROLL_WAYPOINTS.map((wp, idx) => (
        <div
          key={wp.id}
          id={`scroll-sec-${wp.id}`}
          style={{
            height: `${vHeight}px`,
            width: '100%',
            pointerEvents: 'none',
          }}
        />
      ))}
    </div>
  )
}
