import { useEffect, useRef, useState } from 'react'
import { Stage, Layer, Rect, Circle, Text, Group } from 'react-konva'
import { useDispatch, useSelector } from 'react-redux'
import Konva from 'konva'
import {
  fetchPlants,
  createPlant,
  updatePlant,
} from '../store/slices/designSlice'
import {
  setZoom,
  setPan,
  setSelectedPlantId,
  setSnapToGrid,
  setGridSpacing,
  resetCanvas,
} from '../store/slices/canvasSlice'
import { AppDispatch, RootState } from '../store/store'
import './Canvas.css'

interface HistoryState {
  plants: any[]
}

function Canvas() {
  const dispatch = useDispatch<AppDispatch>()
  const { currentDesign, plants } = useSelector((state: RootState) => state.design)
  const { zoom, panX, panY, gridSpacing, snapToGrid, selectedPlantId, showCoordinates } =
    useSelector((state: RootState) => state.canvas)
  const stageRef = useRef<Konva.Stage>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [isPanning, setIsPanning] = useState(false)
  const [panStart, setPanStart] = useState({ x: 0, y: 0 })
  const [draggedPlantType, setDraggedPlantType] = useState<string | null>(null)
  const [history, setHistory] = useState<HistoryState[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)

  useEffect(() => {
    if (currentDesign) {
      dispatch(fetchPlants(currentDesign._id))
    }
  }, [currentDesign, dispatch])

  useEffect(() => {
    // Save to history when plants change
    if (plants.length > 0 || history.length === 0) {
      const newHistory = history.slice(0, historyIndex + 1)
      newHistory.push({ plants: [...plants] })
      setHistory(newHistory)
      setHistoryIndex(newHistory.length - 1)
    }
  }, [plants.length])

  const snapToGridValue = (value: number) => {
    if (!snapToGrid) return value
    return Math.round(value / gridSpacing) * gridSpacing
  }

  const handleWheel = (e: Konva.KonvaEventObject<WheelEvent>) => {
    e.evt.preventDefault()
    const stage = stageRef.current
    if (!stage) return

    const oldScale = zoom
    const pointer = stage.getPointerPosition()
    if (!pointer) return

    const mousePointTo = {
      x: (pointer.x - panX) / oldScale,
      y: (pointer.y - panY) / oldScale,
    }

    const newScale = e.evt.deltaY > 0 ? oldScale * 0.95 : oldScale * 1.05
    const clampedScale = Math.max(0.1, Math.min(5, newScale))
    dispatch(setZoom(clampedScale))

    const newPos = {
      x: pointer.x - mousePointTo.x * clampedScale,
      y: pointer.y - mousePointTo.y * clampedScale,
    }
    dispatch(setPan(newPos))
  }

  const handleStageMouseDown = (e: Konva.KonvaEventObject<MouseEvent>) => {
    if (e.evt.button === 1 || (e.evt.button === 0 && e.evt.ctrlKey)) {
      setIsPanning(true)
      setPanStart({ x: e.evt.clientX - panX, y: e.evt.clientY - panY })
      stageRef.current?.setAttrs({ draggable: true })
    } else if (e.target === e.target.getStage()) {
      dispatch(setSelectedPlantId(null))
    }
  }

  const handleStageMouseMove = (e: Konva.KonvaEventObject<MouseEvent>) => {
    if (isPanning && stageRef.current) {
      const newPos = {
        x: e.evt.clientX - panStart.x,
        y: e.evt.clientY - panStart.y,
      }
      dispatch(setPan(newPos))
    }
  }

  const handleStageMouseUp = () => {
    setIsPanning(false)
    if (stageRef.current) {
      stageRef.current.setAttrs({ draggable: false })
    }
  }

  const handleStageDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'copy'
  }

  const handleStageDrop = async (e: React.DragEvent) => {
    e.preventDefault()
    if (!currentDesign) return

    const plantType = e.dataTransfer.getData('text/plain') || draggedPlantType
    if (!plantType) return

    const stage = stageRef.current
    if (!stage) return

    const pointer = stage.getPointerPosition()
    if (!pointer) return

    const x = snapToGridValue((pointer.x - panX) / zoom)
    const y = snapToGridValue((pointer.y - panY) / zoom)

    const plantData = {
      type: plantType,
      name: plantType.charAt(0).toUpperCase() + plantType.slice(1),
      x: Math.max(0, x),
      y: Math.max(0, y),
      rotation: 0,
      spacing: 100,
    }

    await dispatch(createPlant({ designId: currentDesign._id, plant: plantData }))
    setDraggedPlantType(null)
  }

  const handlePlantDragStart = (e: Konva.KonvaEventObject<DragEvent>) => {
    setIsDragging(true)
    const plantId = (e.target.id() || e.target.parent?.id() || '').toString()
    dispatch(setSelectedPlantId(plantId))
    setDragStart({ x: e.target.x(), y: e.target.y() })
  }

  const handlePlantDragEnd = async (e: Konva.KonvaEventObject<DragEvent>) => {
    setIsDragging(false)
    const target = e.target
    const plantId = (target.id() || (target as any).parent?.id() || '').toString()
    const plant = plants.find((p) => ((p._id || p.id) || '').toString() === plantId)
    if (!plant) return

    // Convert screen coordinates back to world coordinates
    const screenX = target.x()
    const screenY = target.y()
    const worldX = (screenX - panX) / zoom
    const worldY = (screenY - panY) / zoom

    const newX = snapToGridValue(worldX)
    const newY = snapToGridValue(worldY)

    await dispatch(
      updatePlant({
        id: plant._id || plant.id || '',
        plant: { x: Math.max(0, newX), y: Math.max(0, newY) },
      })
    )
  }

  const handlePlantClick = (e: Konva.KonvaEventObject<MouseEvent>) => {
    e.cancelBubble = true
    const plantId = e.target.id() || e.target.parent?.id()
    if (plantId) {
      dispatch(setSelectedPlantId(plantId))
    }
  }

  const handleUndo = () => {
    if (historyIndex > 0) {
      const prevState = history[historyIndex - 1]
      // Note: This is a simplified undo. In production, you'd want to dispatch actions
      setHistoryIndex(historyIndex - 1)
    }
  }

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      const nextState = history[historyIndex + 1]
      // Note: This is a simplified redo. In production, you'd want to dispatch actions
      setHistoryIndex(historyIndex + 1)
    }
  }

  // Handle plant type from palette drag
  useEffect(() => {
    const handleDragStart = (e: CustomEvent) => {
      setDraggedPlantType(e.detail.plantType)
    }
    window.addEventListener('plantDragStart', handleDragStart as EventListener)
    return () => window.removeEventListener('plantDragStart', handleDragStart as EventListener)
  }, [])

  if (!currentDesign) {
    return (
      <div className="canvas-empty">
        <p>No design selected. Create or select a design to start.</p>
      </div>
    )
  }

  const gridSize = gridSpacing * zoom
  const gridOffsetX = panX % gridSize
  const gridOffsetY = panY % gridSize

  return (
    <div className="canvas-container">
      <div className="canvas-controls">
        <div className="control-group">
          <button onClick={() => dispatch(setZoom(zoom * 1.2))}>Zoom In</button>
          <button onClick={() => dispatch(setZoom(zoom * 0.8))}>Zoom Out</button>
          <button onClick={() => dispatch(resetCanvas())}>Reset View</button>
        </div>
        <div className="control-group">
          <label>
            <input
              type="checkbox"
              checked={snapToGrid}
              onChange={(e) => dispatch(setSnapToGrid(e.target.checked))}
            />
            Snap to Grid
          </label>
          <label>
            Grid Spacing:
            <input
              type="number"
              value={gridSpacing}
              onChange={(e) => dispatch(setGridSpacing(parseInt(e.target.value) || 100))}
              min={10}
              max={500}
              style={{ width: '60px', marginLeft: '0.5rem' }}
            />
            mm
          </label>
        </div>
        <div className="control-group">
          <button onClick={handleUndo} disabled={historyIndex <= 0}>
            Undo
          </button>
          <button onClick={handleRedo} disabled={historyIndex >= history.length - 1}>
            Redo
          </button>
        </div>
      </div>

      <div
        className="canvas-wrapper"
        onDragOver={handleStageDragOver}
        onDrop={handleStageDrop}
      >
        <Stage
          ref={stageRef}
          width={window.innerWidth - 580}
          height={window.innerHeight - 100}
          onWheel={handleWheel}
          onMouseDown={handleStageMouseDown}
          onMouseMove={handleStageMouseMove}
          onMouseUp={handleStageMouseUp}
          onMouseLeave={handleStageMouseUp}
        >
          <Layer>
            {/* Grid */}
            {Array.from({ length: Math.ceil((window.innerWidth - 580) / gridSize) + 1 }).map(
              (_, i) => (
                <Rect
                  key={`v-${i}`}
                  x={i * gridSize - gridOffsetX}
                  y={-gridOffsetY}
                  width={1}
                  height={window.innerHeight - 100}
                  fill="#ddd"
                  listening={false}
                />
              )
            )}
            {Array.from({ length: Math.ceil((window.innerHeight - 100) / gridSize) + 1 }).map(
              (_, i) => (
                <Rect
                  key={`h-${i}`}
                  x={-gridOffsetX}
                  y={i * gridSize - gridOffsetY}
                  width={window.innerWidth - 580}
                  height={1}
                  fill="#ddd"
                  listening={false}
                />
              )
            )}

            {/* Design boundary */}
            <Rect
              x={panX}
              y={panY}
              width={currentDesign.width * zoom}
              height={currentDesign.height * zoom}
              stroke="#667eea"
              strokeWidth={2}
              fill="rgba(102, 126, 234, 0.05)"
              listening={false}
            />

            {/* Plants */}
            {plants.map((plant) => {
              const plantId = (plant._id || plant.id || '').toString()
              const isSelected = selectedPlantId === plantId
              // Convert world coordinates to screen coordinates
              const x = panX + plant.x * zoom
              const y = panY + plant.y * zoom
              const size = 30 * zoom

              return (
                <Group
                  key={plantId}
                  id={plantId}
                  x={x}
                  y={y}
                  draggable
                  onDragStart={handlePlantDragStart}
                  onDragEnd={handlePlantDragEnd}
                  onClick={handlePlantClick}
                  rotation={plant.rotation || 0}
                >
                  <Circle
                    radius={size / 2}
                    fill={isSelected ? '#667eea' : '#2ecc71'}
                    stroke={isSelected ? '#5568d3' : '#27ae60'}
                    strokeWidth={isSelected ? 3 : 2}
                  />
                  {showCoordinates && (
                    <Text
                      text={`${Math.round(plant.x)}, ${Math.round(plant.y)}`}
                      fontSize={10 * zoom}
                      fill="#333"
                      x={-20}
                      y={size / 2 + 5}
                      listening={false}
                    />
                  )}
                </Group>
              )
            })}

            {/* Coordinate display */}
            {showCoordinates && (
              <Text
                text={`Zoom: ${(zoom * 100).toFixed(0)}% | Pan: (${Math.round(panX)}, ${Math.round(panY)})`}
                x={10}
                y={10}
                fontSize={12}
                fill="#666"
                listening={false}
              />
            )}
          </Layer>
        </Stage>
      </div>
    </div>
  )
}

export default Canvas

