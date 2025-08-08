// Import React hooks and React Flow components
import React, { useCallback, useMemo, useState } from 'react'
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  addEdge,
  useEdgesState,
  useNodesState,
  MarkerType,
  ConnectionMode,
} from 'reactflow'
// Import React Flow styles
import 'reactflow/dist/style.css'
// Import custom styles
import './App.css'

// Import custom components
import CustomNode from './components/CustomNode.jsx'
import CustomEdge from './components/CustomEdge.jsx'

// Initialize with empty nodes and edges arrays
const initialNodes = []
const initialEdges = []

// Default styling options for all edges
const defaultEdgeOptions = {
  type: 'default',
  animated: false,
  // Edge label styling (color will be set per edge)
  labelStyle: { fontWeight: 500 },
  labelBgPadding: [6, 3],
  labelBgBorderRadius: 8,
  labelBgStyle: { fill: '#ffffff', fillOpacity: 0.9, stroke: '#e5e7eb' },
}

function App() {
  // React Flow hooks for managing nodes and edges state
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)
  // Counter for generating unique node IDs
  const [nextId, setNextId] = useState(1)
  // State for inline text input on canvas
  const [editingNode, setEditingNode] = useState(null)

  // Define custom node and edge types
  const nodeTypes = useMemo(() => ({ custom: CustomNode }), [])
  const edgeTypes = useMemo(() => ({ custom: CustomEdge }), [])

  // Generate random color for edges
  const generateRandomColor = () => {
    const colors = [
      '#3b82f6', // blue
      '#ef4444', // red
      '#10b981', // green
      '#f59e0b', // amber
      '#8b5cf6', // violet
      '#ec4899', // pink
      '#06b6d4', // cyan
      '#84cc16', // lime
      '#f97316', // orange
      '#6366f1', // indigo
    ]
    return colors[Math.floor(Math.random() * colors.length)]
  }

  // Handle new connections between nodes
  const onConnect = useCallback(
    (connection) => {
      const randomColor = generateRandomColor()
      setEdges((eds) =>
        addEdge(
          {
            ...connection,
            type: 'custom',
            // Apply random color to edge and marker
            style: { stroke: randomColor, strokeWidth: 2 },
            markerEnd: {
              type: MarkerType.ArrowClosed,
              width: 18,
              height: 18,
              color: randomColor,
            },
            // Custom data for edge label
            data: {
              label: `${connection.source}→${connection.target}`,
              labelX: null, // Will use default center position initially
              labelY: null,
            },
          },
          eds,
        ),
      )
    },
    [setEdges],
  )

  // Add a new editable node to the canvas
  const handleAddNodeClick = useCallback(() => {
    const id = String(nextId)
    setNextId((n) => n + 1)

    // Random position within a reasonable area
    const position = {
      x: 200 + Math.random() * 400,
      y: 150 + Math.random() * 300,
    }

    // Create new node object with editing state
    const newNode = {
      id,
      type: 'custom',
      position,
      data: { 
        label: 'New Node',
        isEditing: true,
        onEdit: (newText) => updateNodeText(id, newText),
        onStopEdit: () => stopEditing(id)
      },
      style: {
        width: 180,
        height: 60,
      },
    }

    // Add node to existing nodes array
    setNodes((nds) => nds.concat(newNode))
    setEditingNode(id)
  }, [nextId, setNodes])

  // Update node text
  const updateNodeText = useCallback((nodeId, newText) => {
    setNodes((nds) =>
      nds.map((node) =>
        node.id === nodeId
          ? {
              ...node,
              data: {
                ...node.data,
                label: newText || 'New Node',
              },
            }
          : node
      )
    )
  }, [setNodes])

  // Stop editing mode
  const stopEditing = useCallback((nodeId) => {
    setNodes((nds) =>
      nds.map((node) =>
        node.id === nodeId
          ? {
              ...node,
              data: {
                ...node.data,
                isEditing: false,
              },
            }
          : node
      )
    )
    setEditingNode(null)
  }, [setNodes])

  return (
    // Main app container with flex layout
    <div className="app-container">
      {/* Left sidebar with toolbar */}
      <aside className="sidebar">
        {/* Header with title */}
        <div className="sidebar-header">
          <h1 className="sidebar-title">
            Idea Flow
          </h1>
        </div>
        
        {/* Button to add new nodes */}
        <div className="button-container">
          <button
            onClick={handleAddNodeClick}
            className="add-node-button"
          >
            Add Node
          </button>
        </div>

        {/* Footer */}
        <div className="sidebar-footer">
          <div className="copyright-symbol">
            ©
          </div>
          <span className="copyright-text">
            Pragyan Khadka 2025
          </span>
        </div>
      </aside>
      {/* Main canvas area */}
      <main className="main-canvas">
        <div className="reactflow-container">
          {/* React Flow canvas component */}
          <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          minZoom={0.25}
          maxZoom={2}
          defaultEdgeOptions={defaultEdgeOptions}
          // Allow multiple connections from same handle
          connectionMode={ConnectionMode.Loose}
          className="reactflow-wrapper"
          fitView
        >
            {/* Dotted background pattern */}
            <Background variant="dots" gap={24} size={1.6} color="#9ca3af" />
            {/* Mini map for navigation */}
            <MiniMap />
            {/* Zoom and fit controls */}
            <Controls position="top-left" />
          </ReactFlow>
        </div>
      </main>
    </div>
  )
}

export default App
