"use client";

import { useCallback, useEffect, useState } from 'react';
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Edge,
  Node,
  BackgroundVariant,
  PanOnScrollMode,
  reconnectEdge,
  EdgeTypes,
  useReactFlow,
  ReactFlowProvider,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { NodeTypes } from '@xyflow/react';
import DocumentNode, { DocumentNodeData } from './DocumentNode';
import ImageNode from './ImageNode';
import InputNode from './InputNode';
import ImageGeneratorNode from './ImageGeneratorNode';
import BlueprintNode from './BlueprintNode';
import SheetsNode from './SheetsNode';
import { CanvasToolbar, NodeType } from './CanvasToolbar';
import DeletableEdge from './DeletableEdge';
import { DocumentPanel } from './DocumentPanel';
import { BlueprintPanel } from './BlueprintPanel';
import { generateSmartNotificationsFlow } from './flow-generators';

const nodeTypes: NodeTypes = {
  document: DocumentNode,
  image: ImageNode,
  input: InputNode,
  'image-gen': ImageGeneratorNode,
  'text-gen': BlueprintNode,
  sheet: SheetsNode,
};

const edgeTypes: EdgeTypes = {
  deletable: DeletableEdge,
};

const initialNodes: Node[] = [];
const initialEdges: Edge[] = [];

// Mock flow generation for "Hire an SDE-1"
const generateHiringFlow = () => {
  const nodes: Node[] = [
    {
      id: '1',
      type: 'document',
      position: { x: 100, y: 250 },
      data: { label: 'JD Doc', type: 'jd', status: 'complete' },
    },
    {
      id: '2',
      type: 'document',
      position: { x: 400, y: 250 },
      data: { label: 'Candidate Sheet', type: 'candidate', status: 'processing' },
    },
    {
      id: '3',
      type: 'document',
      position: { x: 700, y: 250 },
      data: { label: 'Shortlist Doc', type: 'shortlist', status: 'pending' },
    },
    {
      id: '4',
      type: 'document',
      position: { x: 1000, y: 250 },
      data: { label: 'Feedback Doc', type: 'feedback', status: 'pending' },
    },
    {
      id: '5',
      type: 'document',
      position: { x: 1300, y: 250 },
      data: { label: 'Offer Pack', type: 'offer', status: 'pending' },
    },
  ];

  const edges: Edge[] = [
    { id: 'e1-2', source: '1', target: '2', type: 'deletable' },
    { id: 'e2-3', source: '2', target: '3', type: 'deletable' },
    { id: 'e3-4', source: '3', target: '4', type: 'deletable' },
    { id: 'e4-5', source: '4', target: '5', type: 'deletable' },
  ];

  return { nodes, edges };
};

// Mock flow generation for "Feature Development"
const generateFeatureDevelopmentFlow = () => {
  return generateSmartNotificationsFlow();
};

function FlowCanvasContent({ prompt }: { prompt?: string }) {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [activeTool, setActiveTool] = useState<'select' | 'hand'>('select');
  const [editingNodeId, setEditingNodeId] = useState<string | null>(null);
  const [editingBlueprintId, setEditingBlueprintId] = useState<string | null>(null);
  const editingNode = nodes.find((n) => n.id === editingNodeId);
  const editingBlueprintNode = nodes.find((n) => n.id === editingBlueprintId);
  
  // Find connected document for blueprint
  const connectedDocumentId = editingBlueprintId 
    ? edges.find(e => e.source === editingBlueprintId && nodes.find(n => n.id === e.target)?.type === 'document')?.target 
    : null;
  const connectedDocumentNode = nodes.find(n => n.id === connectedDocumentId);

  const { screenToFlowPosition } = useReactFlow();

  const onNodeClick = useCallback((event: React.MouseEvent, node: Node) => {
    if (node.type === 'document') {
      setEditingNodeId(node.id);
      setEditingBlueprintId(null);
    } else if (node.type === 'text-gen') {
      setEditingBlueprintId(node.id);
      setEditingNodeId(null);
    }
  }, []);

  const onPaneClick = useCallback(() => {
    setEditingNodeId(null);
    setEditingBlueprintId(null);
  }, []);

  const handleDocumentSave = useCallback((nodeId: string, data: any) => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === nodeId) {
          return { ...node, data: { ...node.data, content: data } };
        }
        return node;
      })
    );
  }, [setNodes]);

  const handleTitleChange = useCallback((nodeId: string, title: string) => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === nodeId) {
          return { ...node, data: { ...node.data, label: title } };
        }
        return node;
      })
    );
  }, [setNodes]);

  const handleBlueprintChange = useCallback((nodeId: string, content: string) => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === nodeId) {
          return { ...node, data: { ...node.data, blueprint: content } };
        }
        return node;
      })
    );
  }, [setNodes]);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge({ ...params, type: 'deletable' }, eds)),
    [setEdges],
  );

  const onReconnect = useCallback(
    (oldEdge: Edge, newConnection: Connection) => {
      setEdges((els) => reconnectEdge(oldEdge, newConnection, els));
    },
    [setEdges],
  );

  useEffect(() => {
    // Simulate flow generation based on prompt
    if (prompt) {
      // In a real app, this would be an API call
      let flowData;
      if (prompt.toLowerCase().includes('feature')) {
        flowData = generateFeatureDevelopmentFlow();
      } else {
        flowData = generateHiringFlow();
      }
      
      setNodes(flowData.nodes);
      setEdges(flowData.edges);
    }
  }, [prompt, setNodes, setEdges]);

  const handleUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const src = e.target?.result as string;
      const newNode: Node = {
        id: `image-${Date.now()}`,
        type: 'image',
        position: { x: 100, y: 100 }, // Default position
        data: { src, label: file.name },
      };
      setNodes((nds) => nds.concat(newNode));
    };
    reader.readAsDataURL(file);
  };

  const handleAddNode = (type: NodeType) => {
    const id = `${type}-${Date.now()}`;
    const position = { x: 100 + Math.random() * 50, y: 100 + Math.random() * 50 };
    
    let data: any = { label: `New ${type}` };
    
    if (type === 'document') {
      data = { label: 'New Document', type: 'generic', status: 'pending' };
    } else if (type === 'text-gen') {
      data = { blueprint: 'PRD:\n1. Introduction\n2. Features\n3. Technical Specs' };
    }

    const newNode: Node = {
      id,
      type,
      position,
      data,
    };

    setNodes((nds) => nds.concat(newNode));
  };

  return (
    <div className="relative h-full w-full bg-gray-50">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
        className="bg-gray-50"
        panOnDrag={activeTool === 'hand'}
        selectionOnDrag={activeTool === 'select'}
        panOnScroll={true}
        panOnScrollMode={PanOnScrollMode.Free}
        onReconnect={onReconnect}
        defaultEdgeOptions={{
          type: 'deletable',
          style: { strokeWidth: 2, stroke: '#b1b1b7' },
        }}
      >
        <Controls />
        <MiniMap />
        <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
      </ReactFlow>
      
      <CanvasToolbar 
        activeTool={activeTool} 
        onToolChange={setActiveTool} 
        onUpload={handleUpload}
        onAddNode={handleAddNode}
      />

      <DocumentPanel
        isOpen={!!editingNodeId}
        onClose={() => setEditingNodeId(null)}
        title={(editingNode?.data.label as string) || 'Untitled Document'}
        onTitleChange={(title) => editingNodeId && handleTitleChange(editingNodeId, title)}
        initialContent={editingNode?.data.content}
        onSave={(data) => editingNodeId && handleDocumentSave(editingNodeId, data)}
      />

      <BlueprintPanel
        isOpen={!!editingBlueprintId}
        onClose={() => setEditingBlueprintId(null)}
        blueprintTitle="Blueprint"
        blueprintContent={(editingBlueprintNode?.data.blueprint as string) || ''}
        onBlueprintChange={(content) => editingBlueprintId && handleBlueprintChange(editingBlueprintId, content)}
        documentTitle={(connectedDocumentNode?.data.label as string) || 'No Document Connected'}
        documentContent={connectedDocumentNode?.data.content}
        onDocumentSave={(data) => connectedDocumentId && handleDocumentSave(connectedDocumentId, data)}
        onDocumentTitleChange={(title) => connectedDocumentId && handleTitleChange(connectedDocumentId, title)}
      />
    </div>
  );
}

export default function FlowCanvas(props: { prompt?: string }) {
  return (
    <ReactFlowProvider>
      <FlowCanvasContent {...props} />
    </ReactFlowProvider>
  );
}
