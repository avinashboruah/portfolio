import { useEffect, useRef, useContext } from 'react'
import * as THREE from 'three'
import { DarkThemeContext } from '../context/DarkThemeContext'
import NET from 'vanta/dist/vanta.net.min'

function VantaBackground() {
    const vantaRef = useRef(null)
    const vantaEffect = useRef(null)
    const { isDark } = useContext(DarkThemeContext)

    useEffect(() => {
        // Wait for the ref to be available
        if (!vantaRef.current) return

        // Only create effect if it doesn't exist
        if (!vantaEffect.current) {
            const isMobile = window.innerWidth < 768
            vantaEffect.current = NET({
                el: vantaRef.current,
                THREE: THREE,
                mouseControls: !isMobile,
                touchControls: false,
                gyroControls: false,
                minHeight: 200.00,
                minWidth: 200.00,
                scale: 1.00,
                scaleMobile: 1.00,
                color: isDark === 'dark' ? 0xBFACB5 : 0x7F7B82,  // Lilac Ash (dark) / Rosy Granite (light)
                backgroundColor: isDark === 'dark' ? 0x172121 : 0xE5D0CC,  // Carbon Black (dark) / Almond Silk (light)
                points: isMobile ? 5.00 : 8.00,
                maxDistance: 0.00,
                vertexColors: false,
                spacing: isMobile ? 22.00 : 19.00
            })
        }

        // Cleanup when component unmounts
        return () => {
            if (vantaEffect.current) {
                vantaEffect.current.destroy()
                vantaEffect.current = null
            }
        }
    }, [isDark])

    return (
        <div
            ref={vantaRef}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: -1,
                pointerEvents: 'none'
            }}
        />
    )
}

export default VantaBackground