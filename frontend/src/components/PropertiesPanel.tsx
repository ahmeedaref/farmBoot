import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { updatePlant, deletePlant } from '../store/slices/designSlice'
import { setSelectedPlantId } from '../store/slices/canvasSlice'
import { AppDispatch, RootState } from '../store/store'
import './PropertiesPanel.css'

function PropertiesPanel() {
  const dispatch = useDispatch<AppDispatch>()
  const { plants } = useSelector((state: RootState) => state.design)
  const { selectedPlantId } = useSelector((state: RootState) => state.canvas)
  const selectedPlant = plants.find((p) => (p._id || p.id) === selectedPlantId)

  const [formData, setFormData] = useState({
    name: '',
    type: '',
    x: 0,
    y: 0,
    rotation: 0,
    spacing: 100,
  })

  useEffect(() => {
    if (selectedPlant) {
      setFormData({
        name: selectedPlant.name || '',
        type: selectedPlant.type || '',
        x: selectedPlant.x || 0,
        y: selectedPlant.y || 0,
        rotation: selectedPlant.rotation || 0,
        spacing: selectedPlant.spacing || 100,
      })
    }
  }, [selectedPlant])

  const handleChange = (field: string, value: string | number) => {
    const newData = { ...formData, [field]: value }
    setFormData(newData)
    if (selectedPlant && (selectedPlant._id || selectedPlant.id)) {
      dispatch(
        updatePlant({
          id: selectedPlant._id || selectedPlant.id || '',
          plant: newData,
        })
      )
    }
  }

  const handleDelete = () => {
    if (selectedPlant && (selectedPlant._id || selectedPlant.id)) {
      if (confirm('Are you sure you want to delete this plant?')) {
        dispatch(deletePlant(selectedPlant._id || selectedPlant.id || ''))
        dispatch(setSelectedPlantId(null))
      }
    }
  }

  if (!selectedPlant) {
    return (
      <div className="properties-panel">
        <div className="panel-header">
          <h3>Properties</h3>
        </div>
        <div className="empty-properties">
          <p>Select a plant to edit its properties</p>
        </div>
      </div>
    )
  }

  return (
    <div className="properties-panel">
      <div className="panel-header">
        <h3>Plant Properties</h3>
        <button onClick={handleDelete} className="delete-btn">
          Delete
        </button>
      </div>
      <div className="properties-content">
        <div className="property-group">
          <label>Name</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
          />
        </div>
        <div className="property-group">
          <label>Type</label>
          <input
            type="text"
            value={formData.type}
            onChange={(e) => handleChange('type', e.target.value)}
          />
        </div>
        <div className="property-group">
          <label>X Position (mm)</label>
          <input
            type="number"
            value={formData.x}
            onChange={(e) => handleChange('x', parseFloat(e.target.value) || 0)}
          />
        </div>
        <div className="property-group">
          <label>Y Position (mm)</label>
          <input
            type="number"
            value={formData.y}
            onChange={(e) => handleChange('y', parseFloat(e.target.value) || 0)}
          />
        </div>
        <div className="property-group">
          <label>Rotation (°)</label>
          <input
            type="number"
            value={formData.rotation}
            onChange={(e) => handleChange('rotation', parseFloat(e.target.value) || 0)}
            min={0}
            max={360}
          />
        </div>
        <div className="property-group">
          <label>Spacing (mm)</label>
          <input
            type="number"
            value={formData.spacing}
            onChange={(e) => handleChange('spacing', parseFloat(e.target.value) || 100)}
            min={0}
          />
        </div>
      </div>
    </div>
  )
}

export default PropertiesPanel

