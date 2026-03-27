import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrainCircuit, Wrench, Database, Cpu, Lightbulb, Network } from 'lucide-react';

const nodes = [
  {
    id: 'memory',
    label: 'Memória',
    desc: 'Contexto das interações passadas. (Curto/Longo prazo)',
    icon: Cpu,
    color: '#8B5CF6',
    x: 50, y: 15, // Top
  },
  {
    id: 'rag',
    label: 'RAG',
    desc: 'Busca em PDF e banco vetorial corporativo.',
    icon: Database,
    color: '#10B981',
    x: 83, y: 39, // Top-Right
  },
  {
    id: 'tools',
    label: 'Tools & APIs',
    desc: 'Ações reais: Pesquisa na Web, Execução de Código.',
    icon: Wrench,
    color: '#EF4444',
    x: 71, y: 78, // Bottom-Right
  },
  {
    id: 'mcp',
    label: 'MCP Server',
    desc: 'Conexão segura com infraestrutura local.',
    icon: Network,
    color: '#06B6D4',
    x: 29, y: 78, // Bottom-Left
  },
  {
    id: 'skills',
    label: 'Skills',
    desc: 'Habilidades específicas (ex: DBA, Dev).',
    icon: Lightbulb,
    color: '#F59E0B',
    x: 17, y: 39, // Top-Left
  }
];

const AgentDiagram = () => {
  const [activeNode, setActiveNode] = useState(null);

  return (
    <div className="diagram-container" style={{ position: 'relative', width: '100%', height: '500px', margin: '2rem 0', background: 'rgba(0,0,0,0.2)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
      
      {/* Background Grid */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '30px 30px', opacity: 0.3 }} />

      {/* SVG Connecting Lines */}
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
        {nodes.map((node) => {
          const isActive = activeNode === node.id;
          const isFaded = activeNode && !isActive;
          
          return (
            <motion.line
              key={`line-${node.id}`}
              x1="50%" y1="50%" // Center
              x2={`${node.x}%`} y2={`${node.y}%`}
              stroke={isActive ? node.color : 'rgba(255,255,255,0.2)'}
              strokeWidth={isActive ? 3 : 1}
              strokeDasharray={isActive ? "none" : "5,5"}
              initial={{ pathLength: 0 }}
              animate={{ 
                pathLength: 1,
                opacity: isFaded ? 0.1 : 1
              }}
              transition={{ duration: 1 }}
            />
          );
        })}
        {/* Animated flow dots when a node is active */}
        {activeNode && (
          nodes.filter(n => n.id === activeNode).map(node => (
            <motion.circle
              key={`dot-${node.id}`}
              r="4"
              fill={node.color}
              initial={{ cx: "50%", cy: "50%" }}
              animate={{ cx: `${node.x}%`, cy: `${node.y}%` }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              style={{ filter: `drop-shadow(0 0 5px ${node.color})` }}
            />
          ))
        )}
      </svg>

      {/* Center LLM Node */}
      <div 
        style={{
          position: 'absolute',
          left: '50%', top: '50%',
          width: 0, height: 0,
          zIndex: 30
        }}
        onMouseEnter={() => setActiveNode(null)}
      >
        <motion.div 
          animate={{ scale: activeNode ? 0.95 : 1.05 }}
          className="glass-panel"
          style={{
            position: 'absolute',
            left: '-48px', top: '-48px',
            width: '96px', height: '96px',
            borderRadius: '50%',
            background: '#0B0F19', /* Opaque background to hide inner lines */
            border: '2px solid rgba(59, 130, 246, 0.8)',
            boxShadow: '0 0 40px rgba(59, 130, 246, 0.5)',
            display: 'flex', justifyContent: 'center', alignItems: 'center',
            cursor: 'pointer',
            zIndex: 10
          }}
        >
          <BrainCircuit size={48} color="#60A5FA" />
        </motion.div>
        
        <div style={{ 
          position: 'absolute',
          left: 0,
          top: '55px',
          transform: 'translateX(-50%)',
          width: '200px',
          textAlign: 'center',
          fontWeight: 'bold', 
          fontSize: '1.2rem', 
          textShadow: '0 2px 4px rgba(0,0,0,0.5)',
          pointerEvents: 'none'
        }}>
          LLM Orquestrador
        </div>
      </div>

      {/* Surrounding Nodes */}
      {nodes.map(node => {
        const Icon = node.icon;
        const isActive = activeNode === node.id;
        const isFaded = activeNode && !isActive;
        const isBottom = node.y > 50; // Determine text placement to avoid overflow

        return (
          <motion.div
            key={node.id}
            onMouseEnter={() => setActiveNode(node.id)}
            onMouseLeave={() => setActiveNode(null)}
            animate={{ 
              scale: isActive ? 1.1 : 1,
              opacity: isFaded ? 0.4 : 1
            }}
            style={{
              position: 'absolute',
              left: `${node.x}%`,
              top: `${node.y}%`,
              width: 0, 
              height: 0,
              zIndex: isActive ? 20 : 5
            }}
          >
            {/* The icon, strictly positioned at coordinates */}
            <div 
              style={{
                position: 'absolute',
                left: '-32px', top: '-32px',
                width: '64px', height: '64px',
                borderRadius: '16px',
                background: isActive ? `${node.color}22` : '#0B0F19',
                border: `2px solid ${isActive ? node.color : 'rgba(255,255,255,0.1)'}`,
                display: 'flex', justifyContent: 'center', alignItems: 'center',
                boxShadow: isActive ? `0 0 20px ${node.color}44` : '0 0 10px rgba(0,0,0,0.5)',
                transition: 'all 0.3s',
                cursor: 'pointer',
                zIndex: 10
              }}
            >
              <Icon size={28} color={isActive ? node.color : '#94A3B8'} />
            </div>
            
            {/* The label block, dynamically positioned escaping the center */}
            <div style={{ 
              position: 'absolute',
              left: 0,
              transform: 'translateX(-50%)',
              top: isBottom ? 'auto' : '44px',
              bottom: isBottom ? '44px' : 'auto',
              width: '180px',
              textAlign: 'center',
              background: 'rgba(0,0,0,0.6)',
              padding: '0.5rem 1rem',
              borderRadius: '8px',
              border: isActive ? `1px solid ${node.color}55` : '1px solid transparent',
              backdropFilter: 'blur(4px)',
              pointerEvents: 'auto'
            }}>
              <div style={{ fontWeight: '600', color: isActive ? node.color : '#E2E8F0', marginBottom: '0.25rem' }}>
                {node.label}
              </div>
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    style={{ fontSize: '0.8rem', color: '#CBD5E1', lineHeight: '1.4' }}
                  >
                    {node.desc}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default AgentDiagram;
