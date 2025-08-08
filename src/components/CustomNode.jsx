import React, { useState, useEffect, useRef } from 'react'
import { Handle, Position, NodeResizer } from 'reactflow'
import './CustomNode.css'

function CustomNode({ data, selected }) {
  const [text, setText] = useState(data?.label ?? 'Custom Node')
  const [isEditing, setIsEditing] = useState(data?.isEditing ?? false)
  const inputRef = useRef(null)

  useEffect(() => {
    if (data?.isEditing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [data?.isEditing])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (data?.onEdit) {
      data.onEdit(text)
    }
    if (data?.onStopEdit) {
      data.onStopEdit()
    }
    setIsEditing(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSubmit(e)
    } else if (e.key === 'Escape') {
      setText(data?.label ?? 'Custom Node')
      if (data?.onStopEdit) {
        data.onStopEdit()
      }
      setIsEditing(false)
    }
  }

  const handleDoubleClick = () => {
    setIsEditing(true)
    setText(data?.label ?? 'Custom Node')
  }

  return (
    <div className="custom-node-container">
      {/* Node Resizer - only show when selected */}
      {selected && (
        <NodeResizer
          color="#3b82f6"
          isVisible={selected}
          minWidth={100}
          minHeight={40}
          handleClassName="custom-node-resizer-handle"
          lineClassName="custom-node-resizer-line"
        />
      )}
      
      <div
        className={`custom-node-content ${selected ? 'custom-node-content--selected' : 'custom-node-content--default'} ${(isEditing || data?.isEditing) ? 'custom-node-content--editing' : ''}`}
        onDoubleClick={handleDoubleClick}
      >
        {isEditing || data?.isEditing ? (
          <form onSubmit={handleSubmit} className="custom-node-form">
            <input
              ref={inputRef}
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={handleSubmit}
              className="custom-node-input"
            />
          </form>
        ) : (
          <span className="custom-node-text">
            {data?.label ?? 'Custom Node'}
          </span>
        )}
      </div>
      <Handle type="target" position={Position.Left} className="custom-node-handle" />
      <Handle type="source" position={Position.Right} className="custom-node-handle" />
    </div>
  )
}

export default CustomNode


