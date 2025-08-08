import React, { useCallback, useRef, useState } from 'react'
import {
  BaseEdge,
  EdgeLabelRenderer,
  getBezierPath,
  useReactFlow,
} from 'reactflow'
import './CustomEdge.css'

function CustomEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
  data,
}) {
  const { setEdges } = useReactFlow()
  const [isDragging, setIsDragging] = useState(false)
  const dragRef = useRef(null)
  
  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  })

  // Use custom label position if available, otherwise use center
  const finalLabelX = data?.labelX ?? labelX
  const finalLabelY = data?.labelY ?? labelY

  const handleMouseDown = useCallback((event) => {
    event.stopPropagation()
    setIsDragging(true)
    dragRef.current = {
      startX: event.clientX,
      startY: event.clientY,
      initialLabelX: finalLabelX,
      initialLabelY: finalLabelY,
    }

    const handleMouseMove = (moveEvent) => {
      if (!dragRef.current) return
      
      const deltaX = moveEvent.clientX - dragRef.current.startX
      const deltaY = moveEvent.clientY - dragRef.current.startY
      
      const newLabelX = dragRef.current.initialLabelX + deltaX
      const newLabelY = dragRef.current.initialLabelY + deltaY

      setEdges((edges) =>
        edges.map((edge) => {
          if (edge.id === id) {
            return {
              ...edge,
              data: {
                ...edge.data,
                labelX: newLabelX,
                labelY: newLabelY,
              },
            }
          }
          return edge
        })
      )
    }

    const handleMouseUp = () => {
      setIsDragging(false)
      dragRef.current = null
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)
  }, [id, setEdges, finalLabelX, finalLabelY])

  return (
    <>
      <BaseEdge path={edgePath} markerEnd={markerEnd} style={style} />
      <EdgeLabelRenderer>
        <div
          className={`custom-edge-label ${isDragging ? 'custom-edge-label--grabbing' : 'custom-edge-label--grab'}`}
          style={{
            transform: `translate(-50%, -50%) translate(${finalLabelX}px,${finalLabelY}px)`,
            color: style?.stroke || '#111827',
          }}
          onMouseDown={handleMouseDown}
        >
          {data?.label || `${id}`}
        </div>
      </EdgeLabelRenderer>
    </>
  )
}

export default CustomEdge
