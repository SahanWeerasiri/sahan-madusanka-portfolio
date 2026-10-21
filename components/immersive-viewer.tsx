'use client'

import { SimpleModelViewer } from '@liveroom-tech/react-immersive'
import { modelConfig, modelViewerProps } from '@/src/data/portfolioData'

export function ImmersiveViewer({ mode = 'hero' }: { mode?: 'hero' | 'inspector' }) {
  const modelUrl = mode === 'hero' ? modelConfig.heroModelUrl : modelConfig.inspectorModelUrl

  return (
    <div className={`immersive-shell ${mode === 'hero' ? 'immersive-hero' : 'immersive-inspector'}`}>
      <div className="immersive-model-viewer">
        <SimpleModelViewer
          modelUrl={modelUrl}
          showSceneObjectsPanel={false}
          backgroundColor="var(--background)"
          showSceneSettingsPanel={false}
          enableModelUpload={false}
          autoRotate={modelViewerProps.autoRotate}
          exposure={0.6}
          ambientIntensity={0.8}
          ambientColor="#ffffff"
          directionalIntensity={1.5}
          directionalColor="#ffffff"
          showLoadingOverlay
          refitOnResize
          onModelLoaded={(scene) => {
            // 🧭 Set Direction / Orientation (Angles in Radians)
            // Three.js coordinates: X = Pitch (tilt), Y = Yaw (turn/spin), Z = Roll
            scene.rotation.set(-45.56, 0, 0) // Turns 45° around the vertical Y axis

            // 🔍 Limit Zoom Range (Max Zoom In & Max Zoom Out)
            setTimeout(() => {
              // Access R3F internal store attached to the scene
              const r3fState = (scene as any).__r3f?.root?.getState?.()
              const controls = r3fState?.controls
              if (controls) {
                // Option A: Fixed distance boundaries
                controls.minDistance = 6.5 // 🛑 Closest zoom in limit (cannot pass 1.8 units)
                controls.maxDistance = 13 // 🛑 Furthest zoom out limit (cannot pull back beyond 6.5 units)

                // Option B: Dynamic relative boundaries based on initial fit distance
                // const initialDist = controls.distance || 4.0
                // controls.minDistance = Math.max(1.2, initialDist * 0.45) // e.g. 45% of initial distance
                // controls.maxDistance = initialDist * 1.75                 // e.g. 175% of initial distance
              }
            }, 100) // Small delay allows the initial CameraFitter to finish its auto-framing

            scene.traverse((object: any) => {
              if (!object.isMesh) return

              const materials = Array.isArray(object.material) ? object.material : [object.material]

              materials.forEach((material: any) => {
                material.vertexColors = false

                // If the material relies on a texture map for color
                if (material.map) {
                  // Modern Three.js / R3F color space handling
                  material.map.colorSpace = 'srgb'
                  material.map.needsUpdate = true
                }

                material.needsUpdate = true
              })
            })
          }}
          onLoadError={(error) => console.error('[v0] Model failed to load:', error)}
        />
      </div>
    </div>
  )
}