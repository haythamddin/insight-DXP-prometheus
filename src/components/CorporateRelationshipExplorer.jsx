import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Search, Filter, Users, Building2, Activity, AlertTriangle, Shield, Eye, EyeOff, BarChart3, FileText, Clock, Zap, ChevronDown, ChevronRight, ZoomIn, ZoomOut, Move } from 'lucide-react';

// Enhanced seed data with additional properties for better visualization
const seedData = {
  companies: [
    {
      company_id: "C-100",
      legal_name: "Al Zahra Trading LLC",
      reg_no: "DED-987654",
      jurisdiction: "UAE-Dubai",
      business_activity: ["G-4711", "G-4690"],
      risk_score: 62,
      risk_band: "Medium",
      status: "Active",
      type: "company"
    },
    {
      company_id: "C-200",
      legal_name: "Zahra Holdings Ltd",
      reg_no: "BVI-112233",
      jurisdiction: "BVI",
      business_activity: ["K-6420"],
      risk_score: 78,
      risk_band: "High",
      status: "Active",
      type: "company"
    },
    {
      company_id: "C-300",
      legal_name: "Zahra Logistics FZCO",
      reg_no: "JAFZA-556677",
      jurisdiction: "UAE-Dubai-JAFZA",
      business_activity: ["H-5229"],
      risk_score: 48,
      risk_band: "Low",
      status: "Active",
      parent_company_id: "C-200",
      type: "subsidiary"
    }
  ],
  owners: [
    {
      party_id: "P-1",
      name: "Omar Al Qassim",
      type: "person",
      nationality: "UAE",
      pep: true,
      sanction_flag: false
    },
    {
      party_id: "P-2",
      name: "Sand Dune Investments SPC",
      type: "org",
      nationality: "BVI",
      pep: false,
      sanction_flag: false
    }
  ],
  activities: [
    { code: "G-4711", label: "Retail sale in non-specialized stores", risk_band: "Low" },
    { code: "G-4690", label: "Non-specialized wholesale trade", risk_band: "Medium" },
    { code: "K-6420", label: "Activities of holding companies", risk_band: "High" },
    { code: "H-5229", label: "Other transportation support activities", risk_band: "Medium" }
  ],
  edges: [
    { type: "OWNS", from: "P-1", to: "C-100", ownership_pct: 35, effective_date: "2024-03-10" },
    { type: "OWNS", from: "P-2", to: "C-100", ownership_pct: 65, effective_date: "2024-03-10" },
    { type: "SUBSIDIARY_OF", from: "C-300", to: "C-200", start_date: "2023-06-01" },
    { type: "OPERATES_IN", from: "C-100", to: "G-4711", since: "2019-01-01", confidence: 0.92 },
    { type: "OPERATES_IN", from: "C-100", to: "G-4690", since: "2021-07-01", confidence: 0.85 },
    { type: "OPERATES_IN", from: "C-200", to: "K-6420", since: "2018-05-01", confidence: 0.98 },
    { type: "OPERATES_IN", from: "C-300", to: "H-5229", since: "2020-02-01", confidence: 0.88 }
  ],
  discrepancies: [
    {
      entity_id: "C-100",
      field: "ownership_pct",
      document_value: { "P-1": 40, "P-2": 60 },
      registry_value: { "P-1": 35, "P-2": 65 },
      severity: "Medium",
      source_doc: "TradeLicense-2024-06.pdf",
      source_api: "DED Registry API 2024-07-10"
    }
  ]
};

const CorporateRelationshipExplorer = () => {
  const [selectedEntity, setSelectedEntity] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    entityType: 'all',
    riskBand: 'all',
    jurisdiction: 'all',
    activityCode: 'all'
  });
  const [expandedGroups, setExpandedGroups] = useState({
    companies: true,
    owners: true,
    activities: true
  });
  const [showOnlyPrimary, setShowOnlyPrimary] = useState(true);
  const [hoveredNode, setHoveredNode] = useState(null);
  const [hoveredEdge, setHoveredEdge] = useState(null);
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  // Color palette for consistent theming
  const colors = {
    risk: {
      Low: { bg: '#f0fdf4', border: '#22c55e', text: '#15803d' },
      Medium: { bg: '#fefce8', border: '#eab308', text: '#a16207' },
      High: { bg: '#fef2f2', border: '#ef4444', text: '#dc2626' }
    },
    nodes: {
      company: '#3b82f6',
      subsidiary: '#6366f1',
      person: '#8b5cf6',
      organization: '#06b6d4',
      activity: '#10b981'
    }
  };

  // Generate AI Co-Pilot Insight
  const generateAIInsight = (entity) => {
    if (!entity) return null;

    const insights = {
      summary: "",
      bullets: []
    };

    // Generate summary based on available data
    const name = entity.legal_name || entity.name || entity.label;
    const riskScore = entity.risk_score;
    const riskBand = entity.risk_band;
    const jurisdiction = entity.jurisdiction;
    const status = entity.status;

    if (riskScore && riskBand) {
      if (riskBand === 'High') {
        insights.summary = `${name} carries elevated risk (${riskScore}/100, ${riskBand})${jurisdiction ? ` due to incorporation in ${jurisdiction}` : ''}.`;
      } else if (riskBand === 'Medium') {
        insights.summary = `${name} presents moderate risk (${riskScore}/100, ${riskBand})${jurisdiction ? ` with operations in ${jurisdiction}` : ''}.`;
      } else {
        insights.summary = `${name} shows low risk profile (${riskScore}/100, ${riskBand})${jurisdiction ? ` operating in ${jurisdiction}` : ''}.`;
      }
    } else {
      insights.summary = `${name} is under assessment${jurisdiction ? ` with operations in ${jurisdiction}` : ''}.`;
    }

    // Generate bullet points based on available data
    if (jurisdiction) {
      const isOffshore = ['BVI', 'Cayman', 'Bermuda', 'Seychelles'].some(offshore => 
        jurisdiction.toLowerCase().includes(offshore.toLowerCase())
      );
      
      if (isOffshore) {
        insights.bullets.push({
          icon: '🚩',
          text: `Offshore jurisdiction (${jurisdiction}) — higher opacity`,
          type: 'warning'
        });
      } else {
        insights.bullets.push({
          icon: '🏛️',
          text: `Regulated jurisdiction (${jurisdiction})`,
          type: 'neutral'
        });
      }
    }

    if (riskScore && riskBand) {
      if (riskBand === 'High') {
        insights.bullets.push({
          icon: '⚠️',
          text: `High risk score (${riskScore}/100)`,
          type: 'warning'
        });
      } else if (riskBand === 'Medium') {
        insights.bullets.push({
          icon: '🔶',
          text: `Moderate risk score (${riskScore}/100)`,
          type: 'caution'
        });
      } else {
        insights.bullets.push({
          icon: '✅',
          text: `Low risk score (${riskScore}/100)`,
          type: 'positive'
        });
      }
    }

    if (status) {
      if (status === 'Active') {
        insights.bullets.push({
          icon: '✅',
          text: `Status: ${status} and operational`,
          type: 'positive'
        });
      } else {
        insights.bullets.push({
          icon: '⏸️',
          text: `Status: ${status}`,
          type: 'neutral'
        });
      }
    }

    if (entity.pep) {
      insights.bullets.push({
        icon: '👤',
        text: 'Politically Exposed Person (PEP) identified',
        type: 'warning'
      });
    }

    if (entity.sanction_flag) {
      insights.bullets.push({
        icon: '🛡️',
        text: 'Sanctions screening required',
        type: 'warning'
      });
    }

    // If no specific insights, add general ones
    if (insights.bullets.length === 0) {
      insights.bullets.push({
        icon: '📊',
        text: 'Entity data available for analysis',
        type: 'neutral'
      });
    }

    return insights;
  };

  // Helper functions
  const getRiskColor = (riskBand) => colors.risk[riskBand] || colors.risk.Low;

  const getEntityIcon = (entityType, subType) => {
    if (entityType === 'company') return <Building2 className="w-4 h-4" />;
    if (entityType === 'owner') return <Users className="w-4 h-4" />;
    if (entityType === 'activity') return <Activity className="w-4 h-4" />;
    return <Building2 className="w-4 h-4" />;
  };

  // Group entities by type
  const getGroupedEntities = () => {
    const groups = {
      companies: [],
      owners: [],
      activities: []
    };

    // Add companies and subsidiaries
    seedData.companies.forEach(company => {
      groups.companies.push({ ...company, entityType: 'company' });
    });

    // Add owners
    seedData.owners.forEach(owner => {
      groups.owners.push({ ...owner, entityType: 'owner' });
    });

    // Add activities
    seedData.activities.forEach(activity => {
      groups.activities.push({ ...activity, entityType: 'activity' });
    });

    // Apply filters
    Object.keys(groups).forEach(groupKey => {
      groups[groupKey] = groups[groupKey].filter(entity => {
        // Search filter
        if (searchTerm) {
          const searchFields = [
            entity.legal_name,
            entity.name,
            entity.label,
            entity.reg_no,
            entity.code
          ].filter(Boolean);
          
          const matchesSearch = searchFields.some(field => 
            field.toLowerCase().includes(searchTerm.toLowerCase())
          );
          
          if (!matchesSearch) return false;
        }

        // Entity type filter
        if (filters.entityType !== 'all') {
          if (filters.entityType === 'company' && entity.entityType !== 'company') return false;
          if (filters.entityType === 'owner' && entity.entityType !== 'owner') return false;
          if (filters.entityType === 'activity' && entity.entityType !== 'activity') return false;
        }

        // Risk band filter
        if (filters.riskBand !== 'all' && entity.risk_band !== filters.riskBand) return false;

        // Jurisdiction filter
        if (filters.jurisdiction !== 'all' && entity.jurisdiction !== filters.jurisdiction) return false;

        return true;
      });
    });

    return groups;
  };

  // Initialize graph nodes and positions with improved layout
  useEffect(() => {
    const graphNodes = [];
    const graphEdges = [];

    // Calculate better positions for nodes
    const centerX = 400;
    const centerY = 300;

    // Add company nodes in a hierarchical layout
    seedData.companies.forEach((company, index) => {
      const isSubsidiary = company.parent_company_id;
      graphNodes.push({
        id: company.company_id,
        type: isSubsidiary ? 'subsidiary' : 'company',
        label: company.legal_name,
        data: company,
        x: centerX + (index - 1) * 180,
        y: centerY + (isSubsidiary ? 80 : 0),
        width: 140,
        height: 70,
        color: colors.nodes[isSubsidiary ? 'subsidiary' : 'company']
      });
    });

    // Add owner nodes above companies
    seedData.owners.forEach((owner, index) => {
      graphNodes.push({
        id: owner.party_id,
        type: 'owner',
        subType: owner.type,
        label: owner.name,
        data: owner,
        x: centerX + (index - 0.5) * 200,
        y: centerY - 150,
        radius: 35,
        color: owner.type === 'person' ? colors.nodes.person : colors.nodes.organization
      });
    });

    // Add activity nodes below companies
    seedData.activities.forEach((activity, index) => {
      graphNodes.push({
        id: activity.code,
        type: 'activity',
        label: activity.code,
        data: activity,
        x: centerX + (index - 1.5) * 120,
        y: centerY + 180,
        width: 100,
        height: 35,
        color: colors.nodes.activity
      });
    });

    // Add edges with enhanced properties
    seedData.edges.forEach(edge => {
      const fromNode = graphNodes.find(n => n.id === edge.from);
      const toNode = graphNodes.find(n => n.id === edge.to);
      
      if (fromNode && toNode) {
        graphEdges.push({
          ...edge,
          fromNode,
          toNode,
          id: `${edge.from}-${edge.to}-${edge.type}`
        });
      }
    });

    setNodes(graphNodes);
    setEdges(graphEdges);
  }, []);

  // Enhanced canvas drawing functions
  const drawNode = useCallback((ctx, node) => {
    const isSelected = selectedEntity && 
      ((node.data.company_id && selectedEntity.company_id === node.data.company_id) ||
       (node.data.party_id && selectedEntity.party_id === node.data.party_id) ||
       (node.data.code && selectedEntity.code === node.data.code));
    
    const isHovered = hoveredNode && hoveredNode.id === node.id;

    ctx.save();

    // Apply zoom and pan transformations
    ctx.scale(zoom, zoom);
    ctx.translate(pan.x, pan.y);

    // Enhanced shadow for depth
    if (isSelected || isHovered) {
      ctx.shadowColor = 'rgba(0, 0, 0, 0.15)';
      ctx.shadowBlur = 8;
      ctx.shadowOffsetY = 4;
    }

    // Set colors based on selection and risk
    const riskColor = node.data.risk_band ? getRiskColor(node.data.risk_band) : null;
    
    if (isSelected) {
      ctx.strokeStyle = '#3b82f6';
      ctx.lineWidth = 3;
      ctx.fillStyle = '#dbeafe';
    } else if (isHovered) {
      ctx.strokeStyle = '#6b7280';
      ctx.lineWidth = 2;
      ctx.fillStyle = '#f9fafb';
    } else {
      ctx.strokeStyle = riskColor ? riskColor.border : node.color;
      ctx.lineWidth = 2;
      ctx.fillStyle = '#ffffff';
    }

    // Draw based on node type with improved shapes
    switch (node.type) {
      case 'company':
      case 'subsidiary':
        // Enhanced rounded rectangle
        const radius = 12;
        ctx.beginPath();
        ctx.roundRect(node.x - node.width/2, node.y - node.height/2, node.width, node.height, radius);
        ctx.fill();
        ctx.stroke();
        
        // Add subsidiary tag
        if (node.type === 'subsidiary') {
          ctx.fillStyle = '#6366f1';
          ctx.font = 'bold 10px Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('S', node.x + node.width/2 - 12, node.y - node.height/2 + 15);
        }
        break;
      
      case 'owner':
        if (node.subType === 'person') {
          // Enhanced circle for person
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius, 0, 2 * Math.PI);
          ctx.fill();
          ctx.stroke();
        } else {
          // Enhanced hexagon for organization
          const sides = 6;
          const angle = (Math.PI * 2) / sides;
          ctx.beginPath();
          for (let i = 0; i < sides; i++) {
            const x = node.x + node.radius * Math.cos(i * angle - Math.PI / 2);
            const y = node.y + node.radius * Math.sin(i * angle - Math.PI / 2);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
        break;
      
      case 'activity':
        // Enhanced pill shape
        const pillRadius = node.height / 2;
        ctx.beginPath();
        ctx.roundRect(node.x - node.width/2, node.y - node.height/2, node.width, node.height, pillRadius);
        ctx.fill();
        ctx.stroke();
        break;
    }

    // Enhanced text rendering
    ctx.fillStyle = '#1f2937';
    ctx.font = isSelected ? 'bold 12px Inter, sans-serif' : '11px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    const maxWidth = (node.width || node.radius * 1.6) - 10;
    let text = node.label;
    
    // Truncate text if too long
    if (ctx.measureText(text).width > maxWidth) {
      while (ctx.measureText(text + '...').width > maxWidth && text.length > 0) {
        text = text.slice(0, -1);
      }
      text += '...';
    }
    
    ctx.fillText(text, node.x, node.y);

    // Enhanced badges for special properties
    let badgeY = node.y + (node.height ? node.height/2 : node.radius) + 15;
    
    if (node.data.pep) {
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(node.x - 15, badgeY - 8, 30, 16);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 8px Inter, sans-serif';
      ctx.fillText('PEP', node.x, badgeY);
      badgeY += 20;
    }
    
    if (node.data.sanction_flag) {
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(node.x - 20, badgeY - 8, 40, 16);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 8px Inter, sans-serif';
      ctx.fillText('SANCTION', node.x, badgeY);
    }

    ctx.restore();
  }, [selectedEntity, hoveredNode, zoom, pan]);

  const drawEdge = useCallback((ctx, edge) => {
    ctx.save();
    
    // Apply zoom and pan transformations
    ctx.scale(zoom, zoom);
    ctx.translate(pan.x, pan.y);
    
    const fromX = edge.fromNode.x;
    const fromY = edge.fromNode.y;
    const toX = edge.toNode.x;
    const toY = edge.toNode.y;

    const isHovered = hoveredEdge && hoveredEdge.id === edge.id;

    // Enhanced edge styling based on type
    switch (edge.type) {
      case 'OWNS':
        ctx.strokeStyle = isHovered ? '#4f46e5' : '#6366f1';
        ctx.lineWidth = isHovered ? 3 : 2;
        ctx.setLineDash([]);
        break;
      case 'SUBSIDIARY_OF':
        ctx.strokeStyle = isHovered ? '#7c3aed' : '#8b5cf6';
        ctx.lineWidth = isHovered ? 3 : 2;
        ctx.setLineDash([8, 4]);
        break;
      case 'OPERATES_IN':
        ctx.strokeStyle = isHovered ? '#059669' : '#10b981';
        ctx.lineWidth = isHovered ? 2 : 1;
        ctx.setLineDash([]);
        break;
    }

    // Draw line with smooth curves for better aesthetics
    const controlPointOffset = 20;
    const midX = (fromX + toX) / 2;
    const midY = (fromY + toY) / 2;
    
    ctx.beginPath();
    if (Math.abs(fromX - toX) > Math.abs(fromY - toY)) {
      // Horizontal curve
      ctx.moveTo(fromX, fromY);
      ctx.quadraticCurveTo(midX, fromY - controlPointOffset, toX, toY);
    } else {
      // Vertical curve
      ctx.moveTo(fromX, fromY);
      ctx.quadraticCurveTo(fromX + controlPointOffset, midY, toX, toY);
    }
    ctx.stroke();

    // Enhanced arrowhead for directed edges
    if (edge.type === 'OWNS' || edge.type === 'SUBSIDIARY_OF') {
      const angle = Math.atan2(toY - fromY, toX - fromX);
      const arrowLength = 12;
      const arrowAngle = Math.PI / 6;

      ctx.fillStyle = ctx.strokeStyle;
      ctx.beginPath();
      ctx.moveTo(toX, toY);
      ctx.lineTo(
        toX - arrowLength * Math.cos(angle - arrowAngle),
        toY - arrowLength * Math.sin(angle - arrowAngle)
      );
      ctx.lineTo(
        toX - arrowLength * Math.cos(angle + arrowAngle),
        toY - arrowLength * Math.sin(angle + arrowAngle)
      );
      ctx.closePath();
      ctx.fill();
    }

    // Enhanced edge labels with better positioning
    if (edge.ownership_pct || edge.confidence) {
      const labelX = midX;
      const labelY = midY - 10;
      
      // Background for label
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.strokeStyle = '#e5e7eb';
      ctx.lineWidth = 1;
      
      const labelText = edge.ownership_pct ? `${edge.ownership_pct}%` : `${Math.round(edge.confidence * 100)}%`;
      const textWidth = ctx.measureText(labelText).width;
      
      ctx.fillRect(labelX - textWidth/2 - 4, labelY - 8, textWidth + 8, 16);
      ctx.strokeRect(labelX - textWidth/2 - 4, labelY - 8, textWidth + 8, 16);
      
      ctx.fillStyle = '#374151';
      ctx.font = '10px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(labelText, labelX, labelY);
    }

    ctx.restore();
  }, [hoveredEdge, zoom, pan]);

  const drawGraph = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    
    // Set canvas size with device pixel ratio for crisp rendering
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    // Clear canvas with subtle background
    ctx.fillStyle = '#fafafa';
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Draw grid for better spatial reference
    ctx.strokeStyle = '#f3f4f6';
    ctx.lineWidth = 1;
    const gridSize = 50 * zoom;
    
    for (let x = (pan.x % gridSize); x < rect.width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, rect.height);
      ctx.stroke();
    }
    
    for (let y = (pan.y % gridSize); y < rect.height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(rect.width, y);
      ctx.stroke();
    }

    // Draw edges first (behind nodes)
    edges.forEach(edge => drawEdge(ctx, edge));

    // Draw nodes on top
    nodes.forEach(node => drawNode(ctx, node));
  }, [nodes, edges, drawNode, drawEdge, zoom, pan]);

  // Animation loop
  useEffect(() => {
    const animate = () => {
      drawGraph();
      animationRef.current = requestAnimationFrame(animate);
    };
    
    animate();
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [drawGraph]);

  // Enhanced mouse event handlers
  const handleCanvasMouseMove = useCallback((event) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = (event.clientX - rect.left - pan.x) / zoom;
    const y = (event.clientY - rect.top - pan.y) / zoom;

    // Check for hovered nodes
    const hoveredNode = nodes.find(node => {
      if (node.type === 'owner') {
        const distance = Math.sqrt((x - node.x) ** 2 + (y - node.y) ** 2);
        return distance <= node.radius;
      } else {
        return x >= node.x - node.width/2 && 
               x <= node.x + node.width/2 && 
               y >= node.y - node.height/2 && 
               y <= node.y + node.height/2;
      }
    });

    // Check for hovered edges
    const hoveredEdge = edges.find(edge => {
      const fromX = edge.fromNode.x;
      const fromY = edge.fromNode.y;
      const toX = edge.toNode.x;
      const toY = edge.toNode.y;
      
      // Simple distance check to edge line
      const A = y - fromY;
      const B = fromX - x;
      const C = toX * fromY - fromX * toY;
      const distance = Math.abs(A * toX + B * toY + C) / Math.sqrt(A * A + B * B);
      
      return distance < 10; // 10px tolerance
    });

    setHoveredNode(hoveredNode || null);
    setHoveredEdge(hoveredEdge || null);
    canvas.style.cursor = (hoveredNode || hoveredEdge) ? 'pointer' : 'default';
  }, [nodes, edges, zoom, pan]);

  const handleCanvasClick = useCallback((event) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = (event.clientX - rect.left - pan.x) / zoom;
    const y = (event.clientY - rect.top - pan.y) / zoom;

    // Check if click is on any node
    const clickedNode = nodes.find(node => {
      if (node.type === 'owner') {
        const distance = Math.sqrt((x - node.x) ** 2 + (y - node.y) ** 2);
        return distance <= node.radius;
      } else {
        return x >= node.x - node.width/2 && 
               x <= node.x + node.width/2 && 
               y >= node.y - node.height/2 && 
               y <= node.y + node.height/2;
      }
    });

    if (clickedNode) {
      setSelectedEntity(clickedNode.data);
    }
  }, [nodes, zoom, pan]);

  // Zoom and pan controls
  const handleZoomIn = () => setZoom(prev => Math.min(prev * 1.2, 3));
  const handleZoomOut = () => setZoom(prev => Math.max(prev / 1.2, 0.3));
  const handleResetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  // Render entity card with improved design
  const renderEntityCard = (entity) => {
    const isSelected = selectedEntity && 
      ((entity.company_id && selectedEntity.company_id === entity.company_id) ||
       (entity.party_id && selectedEntity.party_id === entity.party_id) ||
       (entity.code && selectedEntity.code === entity.code));

    const riskColor = entity.risk_band ? getRiskColor(entity.risk_band) : null;

    return (
      <div
        key={entity.company_id || entity.party_id || entity.code}
        className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 shadow-sm hover:shadow-md ${
          isSelected 
            ? 'border-blue-500 bg-blue-50 shadow-md' 
            : 'border-gray-200 bg-white hover:border-gray-300'
        }`}
        onClick={() => setSelectedEntity(entity)}
      >
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center space-x-2">
            {getEntityIcon(entity.entityType, entity.type)}
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
              {entity.type === 'subsidiary' ? 'Subsidiary' : entity.entityType}
            </span>
          </div>
          {riskColor && (
            <span 
              className={`px-2 py-1 rounded-full text-xs font-medium border`}
              style={{
                backgroundColor: riskColor.bg,
                borderColor: riskColor.border,
                color: riskColor.text
              }}
            >
              {entity.risk_band}
            </span>
          )}
        </div>
        
        <h4 className="font-semibold text-gray-900 mb-2 leading-tight">
          {entity.legal_name || entity.name || entity.label}
        </h4>
        
        {entity.reg_no && (
          <p className="text-sm text-gray-600 mb-1 font-mono">{entity.reg_no}</p>
        )}
        
        {entity.code && (
          <p className="text-sm text-gray-600 mb-1 font-mono">{entity.code}</p>
        )}
        
        {entity.jurisdiction && (
          <p className="text-xs text-gray-500 mb-2">{entity.jurisdiction}</p>
        )}
        
        <div className="flex items-center space-x-2 flex-wrap gap-1">
          {entity.pep && (
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800 border border-red-200">
              <AlertTriangle className="w-3 h-3 mr-1" />
              PEP
            </span>
          )}
          {entity.sanction_flag && (
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800 border border-red-200">
              <Shield className="w-3 h-3 mr-1" />
              Sanctions
            </span>
          )}
          {entity.risk_score && (
            <span className="text-xs text-gray-500">
              Risk: {entity.risk_score}/100
            </span>
          )}
        </div>
      </div>
    );
  };

  // Enhanced details content rendering
  const renderDetailsContent = () => {
    if (!selectedEntity) {
      return (
        <div className="flex items-center justify-center h-64 text-gray-500">
          <div className="text-center">
            <Building2 className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p className="text-lg font-medium mb-2">Select a node to see details</p>
            <p className="text-sm">Click on any entity in the graph or list to view detailed information</p>
          </div>
        </div>
      );
    }

    switch (activeTab) {
      case 'overview':
        const aiInsight = generateAIInsight(selectedEntity);
        
        return (
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-3">Entity Information</h4>
              <div className="grid grid-cols-1 gap-3">
                <div>
                  <label className="text-sm font-medium text-gray-500">Full Name</label>
                  <p className="text-sm text-gray-900 font-medium">
                    {selectedEntity.legal_name || selectedEntity.name || selectedEntity.label}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Type</label>
                  <p className="text-sm text-gray-900 capitalize">
                    {selectedEntity.type === 'subsidiary' ? 'Subsidiary Company' : selectedEntity.entityType}
                  </p>
                </div>
                {selectedEntity.jurisdiction && (
                  <div>
                    <label className="text-sm font-medium text-gray-500">Jurisdiction</label>
                    <p className="text-sm text-gray-900">{selectedEntity.jurisdiction}</p>
                  </div>
                )}
                {selectedEntity.status && (
                  <div>
                    <label className="text-sm font-medium text-gray-500">Status</label>
                    <p className="text-sm text-gray-900">{selectedEntity.status}</p>
                  </div>
                )}
                {selectedEntity.risk_score && (
                  <div>
                    <label className="text-sm font-medium text-gray-500">Risk Assessment</label>
                    <div className="flex items-center space-x-2">
                      <p className="text-sm text-gray-900 font-medium">{selectedEntity.risk_score}/100</p>
                      <span 
                        className={`px-2 py-1 rounded-full text-xs font-medium border`}
                        style={{
                          backgroundColor: getRiskColor(selectedEntity.risk_band).bg,
                          borderColor: getRiskColor(selectedEntity.risk_band).border,
                          color: getRiskColor(selectedEntity.risk_band).text
                        }}
                      >
                        {selectedEntity.risk_band}
                      </span>
                    </div>
                  </div>
                )}
              </div>
              
              {/* AI Co-Pilot Insight Panel */}
              {aiInsight ? (
                <div 
                  className="mt-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg shadow-sm"
                  aria-label="AI Co-Pilot Insight panel"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg">🤖</span>
                      <h5 className="font-semibold text-gray-900 text-sm">AI Co-Pilot Insight</h5>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => {
                          // Simulate regeneration by forcing a re-render
                          setSelectedEntity({...selectedEntity});
                        }}
                        className="text-xs text-blue-600 hover:text-blue-800 font-medium px-2 py-1 rounded hover:bg-blue-100 transition-colors"
                        title="Regenerate Insight"
                      >
                        🔄 Regenerate
                      </button>
                      <button
                        onClick={() => setActiveTab('risk')}
                        className="text-xs text-blue-600 hover:text-blue-800 font-medium px-2 py-1 rounded hover:bg-blue-100 transition-colors"
                        title="View detailed risk analysis"
                      >
                        📊 Explain More
                      </button>
                    </div>
                  </div>
                  
                  <p className="text-sm text-gray-800 mb-3 leading-relaxed">
                    {aiInsight.summary}
                  </p>
                  
                  <div className="space-y-2">
                    {aiInsight.bullets.map((bullet, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <span className="text-sm mt-0.5">{bullet.icon}</span>
                        <span 
                          className={`text-sm leading-relaxed ${
                            bullet.type === 'warning' ? 'text-red-700' :
                            bullet.type === 'caution' ? 'text-amber-700' :
                            bullet.type === 'positive' ? 'text-green-700' :
                            'text-gray-700'
                          }`}
                        >
                          {bullet.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="mt-4 p-4 bg-gray-50 border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-lg">🤖</span>
                    <h5 className="font-semibold text-gray-900 text-sm">AI Co-Pilot Insight</h5>
                  </div>
                  <p className="text-sm text-gray-500 italic">
                    AI Insight will appear here once data is available.
                  </p>
                </div>
              )}
            </div>
            
            {(selectedEntity.pep || selectedEntity.sanction_flag) && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <h4 className="font-semibold text-red-900 mb-2 flex items-center">
                  <AlertTriangle className="w-4 h-4 mr-2" />
                  Risk Flags
                </h4>
                <div className="space-y-2">
                  {selectedEntity.pep && (
                    <div className="flex items-center text-sm text-red-800">
                      <span className="font-medium">Politically Exposed Person (PEP)</span>
                    </div>
                  )}
                  {selectedEntity.sanction_flag && (
                    <div className="flex items-center text-sm text-red-800">
                      <span className="font-medium">Sanctions List Match</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        );
      
      case 'ownership':
        const ownershipEdges = seedData.edges.filter(e => e.type === 'OWNS' && e.to === selectedEntity.company_id);
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-900 flex items-center">
              <Users className="w-4 h-4 mr-2" />
              Ownership Structure
            </h4>
            {ownershipEdges.length > 0 ? (
              <div className="space-y-3">
                {ownershipEdges.map((edge, index) => {
                  const owner = seedData.owners.find(o => o.party_id === edge.from);
                  const discrepancy = seedData.discrepancies.find(d => 
                    d.entity_id === selectedEntity.company_id && d.field === 'ownership_pct'
                  );
                  
                  return (
                    <div key={index} className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          {owner?.type === 'person' ? 
                            <Users className="w-4 h-4 text-purple-600" /> : 
                            <Building2 className="w-4 h-4 text-blue-600" />
                          }
                          <span className="font-medium text-gray-900">{owner?.name}</span>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-lg text-gray-900">{edge.ownership_pct}%</p>
                          <p className="text-xs text-gray-500">{edge.effective_date}</p>
                        </div>
                      </div>
                      
                      {discrepancy && (
                        <div className="mt-2 p-2 bg-amber-50 border border-amber-200 rounded">
                          <p className="text-xs text-amber-800 font-medium">Discrepancy Detected</p>
                          <p className="text-xs text-amber-700">
                            Document: {discrepancy.document_value[edge.from]}% | 
                            Registry: {discrepancy.registry_value[edge.from]}%
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-gray-500 text-sm">No ownership information available</p>
            )}
          </div>
        );
      
      case 'activities':
        const activityEdges = seedData.edges.filter(e => e.type === 'OPERATES_IN' && e.from === selectedEntity.company_id);
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-900 flex items-center">
              <Activity className="w-4 h-4 mr-2" />
              Business Activities
            </h4>
            {activityEdges.length > 0 ? (
              <div className="space-y-3">
                {activityEdges.map((edge, index) => {
                  const activity = seedData.activities.find(a => a.code === edge.to);
                  const riskColor = activity ? getRiskColor(activity.risk_band) : null;
                  
                  return (
                    <div key={index} className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="font-mono text-sm font-medium text-gray-900">{activity?.code}</span>
                            {riskColor && (
                              <span 
                                className={`px-2 py-1 rounded-full text-xs font-medium border`}
                                style={{
                                  backgroundColor: riskColor.bg,
                                  borderColor: riskColor.border,
                                  color: riskColor.text
                                }}
                              >
                                {activity?.risk_band}
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-700 mb-2">{activity?.label}</p>
                          <div className="flex items-center space-x-4 text-xs text-gray-500">
                            <span>Since: {edge.since}</span>
                            <span>Confidence: {(edge.confidence * 100).toFixed(0)}%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-gray-500 text-sm">No business activities recorded</p>
            )}
          </div>
        );
      
      case 'risk':
        const currentScore = selectedEntity.risk_score || 0;
        
        return (
          <div className="space-y-6">
            <div>
              <h4 className="font-semibold text-gray-900 flex items-center mb-4">
                <BarChart3 className="w-4 h-4 mr-2" />
                Risk Assessment Breakdown
              </h4>
              
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Overall Risk Score</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-gray-900">{currentScore}</span>
                    <span className="text-sm text-gray-500">/100</span>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${
                      currentScore >= 70 ? 'bg-red-500' : 
                      currentScore >= 40 ? 'bg-amber-500' : 'bg-green-500'
                    }`}
                    style={{ width: `${currentScore}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded-lg">
                  <span className="text-sm font-medium text-red-900">PEP owner (35%)</span>
                  <span className="text-sm font-bold text-red-700">+20</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-amber-50 border border-amber-200 rounded-lg">
                  <span className="text-sm font-medium text-amber-900">High risk activity (K-6420)</span>
                  <span className="text-sm font-bold text-amber-700">+15</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-amber-50 border border-amber-200 rounded-lg">
                  <span className="text-sm font-medium text-amber-900">Offshore jurisdiction (BVI)</span>
                  <span className="text-sm font-bold text-amber-700">+10</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <span className="text-sm font-medium text-yellow-900">Ownership discrepancy</span>
                  <span className="text-sm font-bold text-yellow-700">+5</span>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'audit':
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-900 flex items-center">
              <Clock className="w-4 h-4 mr-2" />
              Audit Trail
            </h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <FileText className="w-4 h-4 text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">Ownership verification completed</p>
                  <p className="text-xs text-gray-600 mt-1">Source: DED Registry API</p>
                  <p className="text-xs text-gray-500 mt-1">2024-07-10 14:30:22 UTC</p>
                </div>
                <button className="text-xs text-blue-600 hover:text-blue-800 font-medium">
                  View Details
                </button>
              </div>
              
              <div className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <FileText className="w-4 h-4 text-green-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">Document upload processed</p>
                  <p className="text-xs text-gray-600 mt-1">Source: TradeLicense-2024-06.pdf</p>
                  <p className="text-xs text-gray-500 mt-1">2024-06-15 09:15:33 UTC</p>
                </div>
                <button className="text-xs text-blue-600 hover:text-blue-800 font-medium">
                  View Document
                </button>
              </div>
              
              <div className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex-shrink-0 w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">Discrepancy detected</p>
                  <p className="text-xs text-gray-600 mt-1">Ownership percentage mismatch identified</p>
                  <p className="text-xs text-gray-500 mt-1">2024-06-15 09:20:15 UTC</p>
                </div>
                <button className="text-xs text-blue-600 hover:text-blue-800 font-medium">
                  View Analysis
                </button>
              </div>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  const groupedEntities = getGroupedEntities();

  return (
    <div className="h-screen bg-white flex">
      {/* Left Pane - 25% */}
      <div className="w-1/4 bg-white border-r border-gray-200 flex flex-col">
        {/* Sticky Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 z-10">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Corporate Relationship Explorer</h2>
          
          {/* Enhanced Search */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search entities..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />
          </div>
          
          {/* Enhanced Filters */}
          <div className="space-y-3">
            <select
              value={filters.entityType}
              onChange={(e) => setFilters({...filters, entityType: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Entity Types</option>
              <option value="company">Companies</option>
              <option value="owner">Owners</option>
              <option value="activity">Activities</option>
            </select>
            
            <div className="grid grid-cols-2 gap-2">
              <select
                value={filters.riskBand}
                onChange={(e) => setFilters({...filters, riskBand: e.target.value})}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Risk</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
              
              <select
                value={filters.jurisdiction}
                onChange={(e) => setFilters({...filters, jurisdiction: e.target.value})}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Jurisdictions</option>
                <option value="UAE-Dubai">UAE-Dubai</option>
                <option value="BVI">BVI</option>
                <option value="UAE-Dubai-JAFZA">UAE-Dubai-JAFZA</option>
              </select>
            </div>
          </div>
        </div>
        
        {/* Grouped Entity List */}
        <div className="flex-1 overflow-y-auto p-4">
          {Object.entries(groupedEntities).map(([groupKey, entities]) => (
            <div key={groupKey} className="mb-6">
              <button
                onClick={() => setExpandedGroups(prev => ({...prev, [groupKey]: !prev[groupKey]}))}
                className="flex items-center justify-between w-full p-2 text-left hover:bg-gray-50 rounded-lg transition-colors"
              >
                <div className="flex items-center space-x-2">
                  {expandedGroups[groupKey] ? 
                    <ChevronDown className="w-4 h-4 text-gray-500" /> : 
                    <ChevronRight className="w-4 h-4 text-gray-500" />
                  }
                  <span className="font-semibold text-gray-900 capitalize">
                    {groupKey} ({entities.length})
                  </span>
                </div>
              </button>
              
              {expandedGroups[groupKey] && (
                <div className="mt-2 space-y-3 pl-6">
                  {entities.map(entity => renderEntityCard(entity))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Center Pane - 50% */}
      <div className="w-1/2 bg-white border-r border-gray-200 flex flex-col">
        {/* Graph Header */}
        <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-gray-50">
          <h3 className="font-semibold text-gray-900 text-lg">Relationship Graph</h3>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleZoomOut}
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              title="Zoom Out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              onClick={handleZoomIn}
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              title="Zoom In"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={handleResetView}
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              title="Reset View"
            >
              <Move className="w-4 h-4" />
            </button>
            <div className="w-px h-6 bg-gray-300 mx-2"></div>
            <button
              onClick={() => setShowOnlyPrimary(!showOnlyPrimary)}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                showOnlyPrimary 
                  ? 'bg-blue-100 text-blue-800 border border-blue-200' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Primary Only
            </button>
          </div>
        </div>
        
        {/* Graph Canvas */}
        <div className="flex-1 relative bg-gray-50">
          <canvas
            ref={canvasRef}
            className="w-full h-full cursor-move"
            onMouseMove={handleCanvasMouseMove}
            onClick={handleCanvasClick}
          />
          
          {/* Enhanced Legend */}
          <div className="absolute bottom-4 right-4 bg-white p-4 rounded-lg shadow-lg border border-gray-200 max-w-xs">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Legend</h4>
            <div className="space-y-2 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-3 bg-blue-500 rounded border border-blue-600"></div>
                  <span>Company</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-3 bg-indigo-500 rounded border border-indigo-600"></div>
                  <span>Subsidiary</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-purple-500 rounded-full border border-purple-600"></div>
                  <span>Person</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-cyan-500 border border-cyan-600" style={{clipPath: 'polygon(50% 0%, 0% 25%, 0% 75%, 50% 100%, 100% 75%, 100% 25%)'}}></div>
                  <span>Organization</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-2 bg-emerald-500 rounded-full border border-emerald-600"></div>
                  <span>Activity</span>
                </div>
              </div>
              <div className="border-t border-gray-200 pt-2 mt-2">
                <div className="flex items-center space-x-2 mb-1">
                  <div className="w-4 h-0 border-t-2 border-blue-500"></div>
                  <span>Ownership</span>
                </div>
                <div className="flex items-center space-x-2 mb-1">
                  <div className="w-4 h-0 border-t-2 border-purple-500 border-dashed"></div>
                  <span>Subsidiary</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-0 border-t border-emerald-500"></div>
                  <span>Activity</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Zoom indicator */}
          <div className="absolute top-4 right-4 bg-white px-2 py-1 rounded text-xs text-gray-600 border border-gray-200">
            {Math.round(zoom * 100)}%
          </div>
        </div>
      </div>

      {/* Right Pane - 25% */}
      <div className="w-1/4 bg-white flex flex-col">
        {/* Details Header */}
        <div className="p-4 border-b border-gray-200 bg-gray-50">
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
            {['overview', 'ownership', 'activities', 'risk', 'audit'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 px-3 py-2 text-xs font-medium rounded-md transition-colors ${
                  activeTab === tab
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>
        
        {/* Details Content */}
        <div className="flex-1 overflow-y-auto p-4">
          {renderDetailsContent()}
        </div>
      </div>
    </div>
  );
};

export default CorporateRelationshipExplorer;

