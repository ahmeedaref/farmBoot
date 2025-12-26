import { useState } from 'react'
import './PlantPalette.css'

const PLANT_TYPES = [
  { type: 'tomato', name: 'Tomato', icon: '🍅', color: '#e74c3c' },
  { type: 'lettuce', name: 'Lettuce', icon: '🥬', color: '#27ae60' },
  { type: 'carrot', name: 'Carrot', icon: '🥕', color: '#f39c12' },
  { type: 'pepper', name: 'Pepper', icon: '🌶️', color: '#e67e22' },
  { type: 'cucumber', name: 'Cucumber', icon: '🥒', color: '#2ecc71' },
  { type: 'onion', name: 'Onion', icon: '🧅', color: '#9b59b6' },
  { type: 'potato', name: 'Potato', icon: '🥔', color: '#34495e' },
  { type: 'corn', name: 'Corn', icon: '🌽', color: '#f1c40f' },
]

interface PlantPaletteProps {
  onPlantSelect?: (plantType: string) => void
}

function PlantPalette({ onPlantSelect }: PlantPaletteProps) {
  const [draggedPlant, setDraggedPlant] = useState<string | null>(null)

  const handleDragStart = (e: React.DragEvent, plantType: string) => {
    setDraggedPlant(plantType)
    e.dataTransfer.effectAllowed = 'copy'
    e.dataTransfer.setData('text/plain', plantType)
    // Also dispatch a custom event for the canvas
    window.dispatchEvent(new CustomEvent('plantDragStart', { detail: { plantType } }))
    if (onPlantSelect) {
      onPlantSelect(plantType)
    }
  }

  const handleDragEnd = () => {
    setDraggedPlant(null)
  }

  return (
    <div className="plant-palette">
      <div className="palette-header">
        <h3>Plant Palette</h3>
        <p className="palette-hint">Drag to canvas</p>
      </div>
      <div className="palette-grid">
        {PLANT_TYPES.map((plant) => (
          <div
            key={plant.type}
            className={`palette-item ${draggedPlant === plant.type ? 'dragging' : ''}`}
            draggable
            onDragStart={(e) => handleDragStart(e, plant.type)}
            onDragEnd={handleDragEnd}
            title={plant.name}
          >
            <div className="plant-icon" style={{ color: plant.color }}>
              {plant.icon}
            </div>
            <div className="plant-name">{plant.name}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default PlantPalette

