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
          exposure={1.0}
          ambientIntensity={1.0}
          ambientColor="#ffffff"
          directionalIntensity={1.5}
          directionalColor="#ffffff"
          showLoadingOverlay
          refitOnResize
          onModelLoaded={(scene) => {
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