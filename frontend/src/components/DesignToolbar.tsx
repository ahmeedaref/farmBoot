import { useSelector } from 'react-redux'
import { RootState } from '../store/store'
import './DesignToolbar.css'

interface DesignToolbarProps {
  designs: any[]
  currentDesign: any
  onNewDesign: () => void
  onSelectDesign: (id: string) => void
}

function DesignToolbar({ designs, currentDesign, onNewDesign, onSelectDesign }: DesignToolbarProps) {
  return (
    <div className="design-toolbar">
      <div className="toolbar-header">
        <h3>Designs</h3>
        <button onClick={onNewDesign} className="new-design-btn">
          + New
        </button>
      </div>
      <div className="designs-list">
        {designs.length === 0 ? (
          <div className="empty-state">No designs yet. Create one!</div>
        ) : (
          designs.map((design) => (
            <div
              key={design._id}
              className={`design-item ${currentDesign?._id === design._id ? 'active' : ''}`}
              onClick={() => onSelectDesign(design._id)}
            >
              <div className="design-name">{design.name}</div>
              <div className="design-meta">
                {design.width} × {design.height}mm
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default DesignToolbar

