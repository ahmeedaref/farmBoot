import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../store/slices/authSlice'
import { fetchDesigns, createDesign, setCurrentDesign, clearPlants, fetchDesign } from '../store/slices/designSlice'
import { AppDispatch, RootState } from '../store/store'
import Canvas from '../components/Canvas'
import PlantPalette from '../components/PlantPalette'
import PropertiesPanel from '../components/PropertiesPanel'
import DesignToolbar from '../components/DesignToolbar'
import './Designer.css'

function Designer() {
  const dispatch = useDispatch<AppDispatch>()
  const { designs, currentDesign } = useSelector((state: RootState) => state.design)
  const { user } = useSelector((state: RootState) => state.auth)
  const [showNewDesignModal, setShowNewDesignModal] = useState(false)
  const [newDesignName, setNewDesignName] = useState('')

  useEffect(() => {
    dispatch(fetchDesigns())
  }, [dispatch])

  const handleNewDesign = async () => {
    if (newDesignName.trim()) {
      await dispatch(createDesign({ name: newDesignName, width: 1000, height: 1000 }))
      setNewDesignName('')
      setShowNewDesignModal(false)
    }
  }

  const handleSelectDesign = async (designId: string) => {
    await dispatch(fetchDesign(designId))
  }

  const handleLogout = () => {
    dispatch(logout())
    dispatch(clearPlants())
  }

  return (
    <div className="designer-container">
      <div className="designer-header">
        <div className="header-left">
          <h1>FarmPot - Plant Designer</h1>
        </div>
        <div className="header-right">
          <span className="user-name">Welcome, {user?.name}</span>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </div>

      <div className="designer-content">
        <div className="designer-sidebar-left">
          <DesignToolbar
            designs={designs}
            currentDesign={currentDesign}
            onNewDesign={() => setShowNewDesignModal(true)}
            onSelectDesign={handleSelectDesign}
          />
          <PlantPalette />
        </div>

        <div className="designer-canvas-area">
          <Canvas />
        </div>

        <div className="designer-sidebar-right">
          <PropertiesPanel />
        </div>
      </div>

      {showNewDesignModal && (
        <div className="modal-overlay" onClick={() => setShowNewDesignModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Create New Design</h2>
            <input
              type="text"
              placeholder="Design name"
              value={newDesignName}
              onChange={(e) => setNewDesignName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleNewDesign()}
              autoFocus
            />
            <div className="modal-actions">
              <button onClick={handleNewDesign}>Create</button>
              <button onClick={() => setShowNewDesignModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Designer

