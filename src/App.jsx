import React, { useState, useEffect, useRef, useCallback } from 'react'
import {
  Mountain, BarChart3, Map, Users, Target,
  CheckCircle2, AlertTriangle, ArrowRight, ChevronDown, ChevronUp,
  Leaf, Globe, Zap, MessageSquare, Star, Shield,
  Recycle, Info, Box, Palette, Ruler
} from 'lucide-react'
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, RadarChart, Radar,
  PolarGrid, PolarAngleAxis, PolarRadiusAxis, Legend
} from 'recharts'

// ─── RESEARCH-BACKED DATA ────────────────────────────────────────────

// Reusable tag component for data sourcing
const SimTag = () => <span className="ml-1.5 text-[9px] px-1 py-0.5 bg-amber-50 text-amber-600 border border-amber-200 rounded font-medium uppercase tracking-wider" title="Simulated for demonstration purposes">simulated</span>

const roadmapItems = [
  { id: 1, title: 'EU Digital Product Passport Infrastructure', team: 'Strategy / Engineering', status: 'in-progress', progress: 35, quarter: 'Q1–Q3', priority: 'P0', rice: 5, impact: 'EU ESPR regulation mandates DPP for textiles by July 2027. Requires QR/NFC on every garment linked to cloud-hosted material composition, sourcing, and sustainability data.', dependencies: ['Sustainable Materials DB v2', 'Supply Chain Traceability Platform'], rationale: 'Regulatory deadline is non-negotiable. EU textile DPP delegated act expected Jan 2026, enforcement July 2027.', techStack: 'GS1 Digital Link, JSON-LD, NFC/QR, REST APIs', kpis: 'Time-to-compliance, data completeness per SKU, cost per passport' },
  { id: 2, title: 'Sustainable Materials Database v2', team: 'Footprint / Product Creation', status: 'in-progress', progress: 55, quarter: 'Q1–Q2', priority: 'P0', rice: 5, impact: 'Patagonia sources 84.4% of materials from preferred sustainable sources. This platform tracks LCA data per material SKU and feeds into DPP and carbon accounting.', dependencies: [], rationale: 'Foundational data layer for DPP compliance and carbon accounting. Addresses #1 user pain point (34 mentions).', techStack: 'Cloud DB, LCA engine (ISO 14040/44), Carbonfact integration', kpis: 'Material lookup time, LCA data coverage %, preferred material adoption rate' },
  { id: 3, title: 'AI-Powered Demand Forecasting', team: 'Business Units / Data', status: 'planning', progress: 15, quarter: 'Q2–Q3', priority: 'P0', rice: 4.5, impact: 'Reduce overproduction waste by 15–20%. Industry benchmarks show AI forecasting delivers 60% fewer stockouts, 3%+ sales boost.', dependencies: ['Data Platform modernization'], rationale: 'Morgan Stanley reports AI adoption in apparel rose from 20% to 44% in H1 2025. Overproduction is mission-critical for Patagonia.', techStack: 'ML pipeline, Cloud AI, historical sales + weather + social signals', kpis: 'Forecast accuracy (MAPE), overproduction %, stockout rate' },
  { id: 4, title: 'Worn Wear Platform 2.0', team: 'Marketing / Engineering', status: 'in-progress', progress: 60, quarter: 'Q1–Q2', priority: 'P1', rice: 4, impact: 'Scale circular economy program 3x. V2 adds automated condition assessment, dynamic pricing, and mobile-first trade-in flow.', dependencies: [], rationale: "Arc'teryx ReBird and TNF Renewed are scaling fast. Patagonia must defend its first-mover advantage.", techStack: 'React Native, ML condition grading, dynamic pricing engine', kpis: 'Trade-in volume, resale conversion rate, items diverted from landfill' },
  { id: 5, title: 'Supply Chain Traceability Platform', team: 'Footprint / Engineering', status: 'planning', progress: 20, quarter: 'Q2–Q4', priority: 'P1', rice: 4, impact: 'Real-time visibility from fiber to finished product. Builds on Footprint Chronicles with IoT sensor data and blockchain-verified provenance.', dependencies: ['Sustainable Materials DB v2'], rationale: 'Patagonia publishes full factory lists but lacks real-time tracking. 31 user research mentions cite this as critical.', techStack: 'IoT sensors, blockchain (Hyperledger), RFID/NFC, API gateway', kpis: 'Traceability coverage %, data latency, supplier compliance rate' },
  { id: 6, title: 'Cloud PLM Migration', team: 'Product Creation / IT', status: 'planning', progress: 10, quarter: 'Q3–Q4', priority: 'P1', rice: 3.5, impact: 'Modernize product creation workflow. Reduces product creation cycle by 3+ weeks. Enables 3D digital sampling.', dependencies: ['Sustainable Materials DB v2'], rationale: 'PLM market growing at 7.3% CAGR. Centric acquired Contentserv (€220M) for AI-powered PIM.', techStack: 'Cloud PLM (PTC vs Centric), Adobe Substance 3D, Browzwear', kpis: 'Design-to-production cycle time, physical sample count' },
  { id: 7, title: 'Carbon Accounting & ESG Automation', team: 'Footprint / Finance', status: 'backlog', progress: 5, quarter: 'Q3–Q4', priority: 'P2', rice: 3, impact: 'Automate Scope 1/2/3 emissions tracking. Patagonia targets 80% Scope 1&2 reduction and 55% Scope 3 reduction by 2030.', dependencies: ['Sustainable Materials DB v2', 'Supply Chain Traceability'], rationale: 'CSRD reporting obligations are active. Carbonfact ($15M Series A) offers apparel-specific LCA.', techStack: 'Carbonfact, GHG Protocol automation, ERP integration', kpis: 'Scope 1/2/3 emissions (tons CO2e), reporting cycle time' },
  { id: 8, title: 'Supplier Transparency Portal', team: 'Footprint / Partnerships', status: 'backlog', progress: 0, quarter: 'Q4+', priority: 'P2', rice: 2.5, impact: 'Self-service portal for 800+ supplier factories for DPP, environmental compliance, Fair Trade documentation.', dependencies: ['Supply Chain Traceability', 'Carbon Accounting'], rationale: "Infor Nexus connects 94,000+ suppliers. REI's CEPA trains suppliers on clean energy.", techStack: 'Supplier portal, API integrations, compliance workflow engine', kpis: 'Supplier adoption rate, data submission timeliness' },
  { id: 9, title: '3D Digital Product Creation', team: 'Product Creation / Innovation', status: 'backlog', progress: 0, quarter: 'Q4+', priority: 'P3', rice: 2, impact: 'Virtual prototyping reduces physical samples by 50%+. Browzwear VStitcher achieves 95% first-time-right.', dependencies: ['Cloud PLM Migration'], rationale: 'Physical sampling is expensive and wasteful — antithetical to Patagonia\'s mission.', techStack: 'Browzwear VStitcher or CLO 3D, Adobe Substance 3D, WebGL', kpis: 'Physical sample reduction %, design iteration speed' },
]

const competitorData = [
  { subject: 'Circular Economy', Patagonia: 95, NorthFace: 55, REI: 60, ArcTeryx: 70 },
  { subject: 'Supply Chain', Patagonia: 92, NorthFace: 60, REI: 75, ArcTeryx: 55 },
  { subject: 'Digital Commerce', Patagonia: 65, NorthFace: 80, REI: 78, ArcTeryx: 85 },
  { subject: 'Material Innovation', Patagonia: 95, NorthFace: 65, REI: 45, ArcTeryx: 80 },
  { subject: 'Data & AI', Patagonia: 55, NorthFace: 70, REI: 72, ArcTeryx: 75 },
  { subject: 'Sustainability', Patagonia: 95, NorthFace: 60, REI: 80, ArcTeryx: 65 },
]

const competitorRevenue = [
  { name: 'North Face', revenue: 3.7, growth: 19, dtcMix: 47, color: '#1059ab' },
  { name: 'REI', revenue: 3.53, growth: -6.2, dtcMix: 100, color: '#84bcec' },
  { name: 'Columbia', revenue: 3.36, growth: -3.4, dtcMix: 35, color: '#6b6b6b' },
  { name: "Arc'teryx", revenue: 2.0, growth: 36, dtcMix: 70, color: '#fb6526' },
  { name: 'Patagonia*', revenue: 1.0, growth: 8, dtcMix: 55, color: '#000000' },
]

const userResearchThemes = [
  { theme: 'Product Creation teams need faster material lookup & LCA data', mentions: 34, sentiment: 'negative', severity: 'high', persona: 'Product Designer', roadmapLink: 'Sustainable Materials DB v2' },
  { theme: 'Supply chain users request real-time tracking & provenance data', mentions: 31, sentiment: 'negative', severity: 'high', persona: 'Supply Chain Mgr', roadmapLink: 'Supply Chain Traceability Platform' },
  { theme: 'Field testers want mobile-first feedback & repair request tools', mentions: 28, sentiment: 'negative', severity: 'high', persona: 'Field Tester', roadmapLink: 'Worn Wear Platform 2.0' },
  { theme: 'Marketing loves the content pipeline but wants better product data', mentions: 22, sentiment: 'positive', severity: 'low', persona: 'Content Manager', roadmapLink: 'Cloud PLM Migration' },
  { theme: 'Sustainability team needs automated carbon accounting & LCA engine', mentions: 19, sentiment: 'negative', severity: 'medium', persona: 'Sustainability Analyst', roadmapLink: 'Carbon Accounting & ESG Automation' },
  { theme: 'Retail staff praise POS improvements, request inventory visibility', mentions: 15, sentiment: 'positive', severity: 'low', persona: 'Store Associate', roadmapLink: 'AI-Powered Demand Forecasting' },
  { theme: 'Design team wants 3D sampling to reduce physical prototypes', mentions: 12, sentiment: 'neutral', severity: 'medium', persona: 'Senior Designer', roadmapLink: '3D Digital Product Creation' },
]

const channelMix = [
  { name: 'DTC Web', value: 35, color: '#000000' },
  { name: 'Retail', value: 28, color: '#6b6b6b' },
  { name: 'Wholesale', value: 25, color: '#a0a0a0' },
  { name: 'Worn Wear', value: 12, color: '#1059ab' },
]

// Product data for visualization
const products = [
  { id: 1, name: 'Nano Puff® Jacket', line: 'Insulation', season: 'Fall 2026', material: '100% Postconsumer Recycled Polyester', color: '#2d2d2d', accent: '#1059ab', fill: 'Fair Trade Certified™', weight: '337g', features: ['Windproof', 'Water-Resistant', 'Compressible'], sustainability: { recycledContent: 100, repairability: 95, carbonReduction: 42 }, imageUrl: 'https://www.patagonia.com/dw/image/v2/BDJB_PRD/on/demandware.static/-/Sites-patagonia-master/default/dw05db49f9/image/84213_NENA.jpg?sfrm=png&sw=600', fallbackColor: '#2d2d2d' },
  { id: 2, name: 'Torrentshell 3L Jacket', line: 'Rainwear', season: 'Spring 2026', material: '100% Recycled Nylon, H2No® Performance', color: '#1059ab', accent: '#84bcec', fill: 'PFAS-Free DWR', weight: '394g', features: ['Waterproof', 'Breathable', '3-Layer'], sustainability: { recycledContent: 100, repairability: 90, carbonReduction: 38 }, imageUrl: 'https://www.patagonia.com/dw/image/v2/BDJB_PRD/on/demandware.static/-/Sites-patagonia-master/default/dwe3a5e4a1/image/85241_BLK.jpg?sfrm=png&sw=600', fallbackColor: '#1059ab' },
  { id: 3, name: 'Better Sweater® Jacket', line: 'Fleece', season: 'Fall 2026', material: '100% Recycled Polyester Fleece', color: '#4a7c59', accent: '#6b8f71', fill: 'Fair Trade Certified™', weight: '560g', features: ['Moisture-Wicking', 'Durable', 'Layerable'], sustainability: { recycledContent: 100, repairability: 92, carbonReduction: 35 }, imageUrl: 'https://www.patagonia.com/dw/image/v2/BDJB_PRD/on/demandware.static/-/Sites-patagonia-master/default/dw5b4db155/image/25528_STH.jpg?sfrm=png&sw=600', fallbackColor: '#4a7c59' },
  { id: 4, name: 'Capilene® Cool Trail Shirt', line: 'Baselayer', season: 'Summer 2026', material: 'Recycled Polyester / Tencel™ Blend', color: '#fb6526', accent: '#f9a971', fill: 'HeiQ® Fresh odor control', weight: '119g', features: ['Moisture-Wicking', 'UPF 50+', 'Quick-Dry'], sustainability: { recycledContent: 85, repairability: 80, carbonReduction: 30 }, imageUrl: 'https://www.patagonia.com/dw/image/v2/BDJB_PRD/on/demandware.static/-/Sites-patagonia-master/default/dw04c7f9ea/image/45385_BLK.jpg?sfrm=png&sw=600', fallbackColor: '#fb6526' },
]


// ─── COMPONENTS ──────────────────────────────────────────────────────

function NavItem({ icon: Icon, label, active, onClick, badge }) {
  return (
    <button onClick={onClick}
      className={`flex items-center gap-3 w-full px-4 py-3 text-sm tracking-wide transition-all border-l-2
        ${active ? 'border-black text-black font-semibold bg-gray-50' : 'border-transparent text-gray-400 hover:text-black hover:border-gray-300'}`}>
      <Icon size={17} strokeWidth={active ? 2 : 1.5} />
      <span className="flex-1 text-left">{label}</span>
      {badge && <span className="text-[10px] font-medium text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">{badge}</span>}
    </button>
  )
}

function StatCard({ icon: Icon, label, value, subtitle }) {
  return (
    <div className="bg-white rounded-lg p-5 border border-gray-200 hover:border-gray-300 transition-colors">
      <div className="flex items-center gap-2 mb-3">
        <Icon size={16} className="text-gray-400" strokeWidth={1.5} />
        <p className="text-xs text-gray-400 uppercase tracking-widest font-medium">{label}</p>
      </div>
      <p className="text-3xl font-light text-black tracking-tight">{value}</p>
      {subtitle && <p className="text-xs text-gray-400 mt-1.5">{subtitle}</p>}
    </div>
  )
}

function RoadmapCard({ item, expanded, onToggle }) {
  const statusStyles = {
    'in-progress': 'text-black border-black',
    'planning': 'text-gray-500 border-gray-400',
    'backlog': 'text-gray-300 border-gray-200'
  }
  const priorityDots = { P0: 'bg-black', P1: 'bg-gray-500', P2: 'bg-gray-300', P3: 'bg-gray-200' }

  return (
    <div className={`bg-white border ${item.priority === 'P0' ? 'border-black' : 'border-gray-200'} rounded-lg hover:border-gray-400 transition-colors`}>
      <div className="p-5 cursor-pointer" onClick={onToggle}>
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-start gap-3 flex-1">
            <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${priorityDots[item.priority]}`} />
            <div className="flex-1">
              <h4 className="font-medium text-black text-sm">{item.title}</h4>
              <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-400">
                <span>{item.team}</span>
                <span>{item.quarter} 2026</span>
                <span className="font-medium text-gray-600">RICE {item.rice}<SimTag /></span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 ml-3">
            <span className={`text-[10px] px-2 py-0.5 rounded border font-medium uppercase tracking-wider ${statusStyles[item.status]}`}>{item.status}</span>
            {expanded ? <ChevronUp size={14} className="text-gray-300" /> : <ChevronDown size={14} className="text-gray-300" />}
          </div>
        </div>
        <div className="ml-5 mt-3">
          <div className="w-full bg-gray-100 rounded-full h-1">
            <div className="bg-black rounded-full h-1 transition-all" style={{ width: `${item.progress}%` }} />
          </div>
        </div>
      </div>
      {expanded && (
        <div className="px-5 pb-5 border-t border-gray-100 pt-4 space-y-3 ml-5">
          <div>
            <p className="text-[10px] font-medium text-gray-400 uppercase tracking-widest mb-1">Impact</p>
            <p className="text-sm text-gray-600 leading-relaxed">{item.impact}</p>
          </div>
          <div>
            <p className="text-[10px] font-medium text-gray-400 uppercase tracking-widest mb-1">Rationale</p>
            <p className="text-sm text-gray-500 leading-relaxed">{item.rationale}</p>
          </div>
          <div className="flex flex-wrap gap-6">
            <div>
              <p className="text-[10px] font-medium text-gray-400 uppercase tracking-widest mb-1">Tech Stack</p>
              <p className="text-xs text-gray-500">{item.techStack}</p>
            </div>
            <div>
              <p className="text-[10px] font-medium text-gray-400 uppercase tracking-widest mb-1">KPIs</p>
              <p className="text-xs text-gray-500">{item.kpis}</p>
            </div>
          </div>
          {item.dependencies.length > 0 && (
            <div>
              <p className="text-[10px] font-medium text-gray-400 uppercase tracking-widest mb-1">Dependencies</p>
              <div className="flex flex-wrap gap-1.5">
                {item.dependencies.map((d, i) => (
                  <span key={i} className="text-xs border border-gray-200 text-gray-500 px-2 py-0.5 rounded">{d}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// ─── PAGES ───────────────────────────────────────────────────────────

function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-light text-black tracking-tight">Product Technology Overview</h2>
        <p className="text-gray-400 text-sm mt-1">Cross-functional KPIs aligned to FY2030 targets</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Leaf} label="Preferred Materials" value="84.4%" subtitle="Target: 100% by FY2030" />
        <StatCard icon={Zap} label="Renewable Energy" value="98%" subtitle="Owned & operated facilities" />
        <StatCard icon={Recycle} label="PFAS-Free DWR" value="99%" subtitle="Eliminated toxic fluorinated DWR" />
        <StatCard icon={Globe} label="Fair Trade" value="$37M+" subtitle="Lifetime premiums · 1,000+ styles" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg p-5 border border-gray-200">
          <h3 className="text-sm font-medium text-black mb-1">Mission-Critical Milestones</h3>
          <p className="text-xs text-gray-400 mb-4">Key regulatory and strategic deadlines</p>
          <div className="space-y-4 mt-2">
            {[
              { date: 'Jan 2026', title: 'EU DPP Delegated Act Expected', status: 'upcoming', source: 'real' },
              { date: 'Jul 2027', title: 'EU ESPR Textile DPP Enforcement', status: 'deadline', source: 'real' },
              { date: 'FY2025', title: '98% Renewable Energy Achieved', status: 'done', source: 'real' },
              { date: 'FY2025', title: '84.4% Preferred Materials', status: 'done', source: 'real' },
              { date: 'FY2030', title: '100% Preferred Materials Target', status: 'target', source: 'real' },
              { date: 'FY2030', title: '80% Scope 1&2 Reduction (SBTi)', status: 'target', source: 'real' },
            ].map((m, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="text-[10px] text-gray-400 w-16 flex-shrink-0 font-medium">{m.date}</span>
                <div className={`w-2 h-2 rounded-full flex-shrink-0 ${m.status === 'done' ? 'bg-pat-sage' : m.status === 'deadline' ? 'bg-black' : m.status === 'upcoming' ? 'bg-pat-orange' : 'bg-gray-300'}`} />
                <span className="text-sm text-gray-700">{m.title}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg p-5 border border-gray-200">
          <h3 className="text-sm font-medium text-black mb-1">Revenue Channel Mix<SimTag /></h3>
          <p className="text-xs text-gray-400 mb-4">Worn Wear growing as circular economy scales</p>
          <div className="flex items-center justify-center gap-8">
            <ResponsiveContainer width="50%" height={220}>
              <PieChart>
                <Pie data={channelMix} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} innerRadius={58} strokeWidth={0}>
                  {channelMix.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-3">
              {channelMix.map((ch, i) => (
                <div key={i} className="flex items-center gap-2.5 text-sm">
                  <div className="w-3 h-3 rounded-full" style={{ background: ch.color }} />
                  <span className="text-gray-500">{ch.name}</span>
                  <span className="font-medium text-black">{ch.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}

function RoadmapPage() {
  const [expanded, setExpanded] = useState(null)
  const [filter, setFilter] = useState('all')
  const filtered = filter === 'all' ? roadmapItems : roadmapItems.filter(i => i.status === filter)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-light text-black tracking-tight">Product Roadmap</h2>
        <p className="text-gray-400 text-sm mt-1">RICE-prioritized · Informed by regulation, competitive pressure, and user research</p>
      </div>

      <div className="bg-white rounded-lg p-4 border border-black">
        <div className="flex items-start gap-3">
          <AlertTriangle size={16} className="text-black mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-black">Critical: EU Digital Product Passport — July 2027</p>
            <p className="text-xs text-gray-500 mt-0.5">All products sold in the EU must carry a digital passport with material, sourcing, and sustainability data.</p>
          </div>
        </div>
      </div>

      <div className="flex gap-2">
        {['all', 'in-progress', 'planning', 'backlog'].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded text-xs font-medium capitalize transition-all border
              ${filter === f ? 'bg-black text-white border-black' : 'bg-white text-gray-400 border-gray-200 hover:border-gray-400'}`}>
            {f === 'all' ? 'All' : f}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map(item => (
          <RoadmapCard key={item.id} item={item} expanded={expanded === item.id}
            onToggle={() => setExpanded(expanded === item.id ? null : item.id)} />
        ))}
      </div>

      <div className="bg-white rounded-lg p-5 border border-gray-200">
        <h3 className="text-sm font-medium text-black mb-4">RICE Score Prioritization<SimTag /></h3>
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={roadmapItems} layout="vertical" margin={{ left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis type="number" tick={{ fontSize: 11 }} stroke="#a0a0a0" domain={[0, 5]} />
            <YAxis dataKey="title" type="category" width={240} tick={{ fontSize: 10 }} stroke="#a0a0a0" />
            <Tooltip />
            <Bar dataKey="rice" radius={[0, 4, 4, 0]} name="RICE Score">
              {roadmapItems.map((item, i) => (
                <Cell key={i} fill={item.priority === 'P0' ? '#000000' : item.priority === 'P1' ? '#6b6b6b' : item.priority === 'P2' ? '#a0a0a0' : '#d5d5d5'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

// ─── BROWZWEAR VSTITCHER-INSPIRED GARMENT SIMULATION ─────────────────

// Detailed mannequin with fitted garment SVG
function MannequinWithGarment({ product, view, showWireframe, showPressure }) {
  const isBack = view === 'back'
  const isSide = view === 'side'

  return (
    <svg viewBox="0 0 400 600" className="w-full h-full" style={{ filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.08))' }}>
      <defs>
        <linearGradient id={`skin-${product.id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8d5c4" />
          <stop offset="100%" stopColor="#d4bfae" />
        </linearGradient>
        <linearGradient id={`fabric-${product.id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={product.color} />
          <stop offset="50%" stopColor={product.accent} />
          <stop offset="100%" stopColor={product.color} />
        </linearGradient>
        <linearGradient id={`fabricDark-${product.id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={product.color} stopOpacity="0.9" />
          <stop offset="100%" stopColor="#1a1a1a" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id={`pressure-${product.id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#22c55e" />
          <stop offset="40%" stopColor="#eab308" />
          <stop offset="70%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#ef4444" />
        </linearGradient>
        <pattern id="wireframe" width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M 12 0 L 0 12 M 0 0 L 12 12" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" fill="none" />
        </pattern>
        <filter id="clothShadow">
          <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
          <feOffset dx="2" dy="3" />
          <feComponentTransfer><feFuncA type="linear" slope="0.15" /></feComponentTransfer>
          <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* Background grid */}
      <rect width="400" height="600" fill="#fafafa" />
      {Array.from({ length: 20 }).map((_, i) => (
        <React.Fragment key={`g-${i}`}>
          <line x1={i * 20} y1="0" x2={i * 20} y2="600" stroke="#f0f0f0" strokeWidth="0.5" />
          <line x1="0" y1={i * 30} x2="400" y2={i * 30} stroke="#f0f0f0" strokeWidth="0.5" />
        </React.Fragment>
      ))}

      {/* Center line */}
      <line x1="200" y1="30" x2="200" y2="570" stroke="#e0e0e0" strokeWidth="0.5" strokeDasharray="4 4" />

      <g transform={isSide ? 'translate(30, 0)' : ''}>
        {/* ── HEAD ── */}
        <ellipse cx={isSide ? 190 : 200} cy="72" rx={isSide ? 26 : 30} ry="36" fill={`url(#skin-${product.id})`} />
        {!isBack && !isSide && <ellipse cx="200" cy="72" rx="22" ry="28" fill="none" stroke="#cbb8a5" strokeWidth="0.5" />}
        {/* Hair hint */}
        <ellipse cx={isSide ? 185 : 200} cy="52" rx={isSide ? 28 : 32} ry="20" fill="#5a4a3a" opacity="0.6" />

        {/* ── NECK ── */}
        <rect x={isSide ? 180 : 188} y="106" width={isSide ? 20 : 24} height="22" rx="8" fill={`url(#skin-${product.id})`} />

        {/* ── JACKET BODY ── */}
        <g filter="url(#clothShadow)">
          {/* Main torso shell */}
          <path d={isSide
            ? 'M 160,128 C 158,128 148,135 145,160 L 142,280 C 142,290 150,296 175,298 L 220,298 C 230,296 235,290 234,280 L 230,160 C 228,135 222,128 218,128 Z'
            : isBack
            ? 'M 138,128 C 130,130 118,140 112,168 L 105,280 C 105,292 120,300 200,300 C 280,300 295,292 295,280 L 288,168 C 282,140 270,130 262,128 Z'
            : 'M 138,128 C 130,130 118,140 112,168 L 105,280 C 105,292 120,300 200,300 C 280,300 295,292 295,280 L 288,168 C 282,140 270,130 262,128 Z'
          } fill={showPressure ? `url(#pressure-${product.id})` : `url(#fabric-${product.id})`} />

          {/* Wireframe overlay */}
          {showWireframe && <path d={isSide
            ? 'M 160,128 C 158,128 148,135 145,160 L 142,280 C 142,290 150,296 175,298 L 220,298 C 230,296 235,290 234,280 L 230,160 C 228,135 222,128 218,128 Z'
            : 'M 138,128 C 130,130 118,140 112,168 L 105,280 C 105,292 120,300 200,300 C 280,300 295,292 295,280 L 288,168 C 282,140 270,130 262,128 Z'
          } fill="url(#wireframe)" />}

          {/* Collar */}
          <ellipse cx={isSide ? 190 : 200} cy="128" rx={isSide ? 32 : 64} ry="14" fill={product.accent} stroke={product.color} strokeWidth="1" />

          {/* Front zipper line */}
          {!isBack && !isSide && <>
            <line x1="200" y1="134" x2="200" y2="298" stroke="rgba(0,0,0,0.3)" strokeWidth="2" />
            <line x1="200" y1="134" x2="200" y2="298" stroke="rgba(255,255,255,0.2)" strokeWidth="1" strokeDasharray="3 3" />
            {/* Zipper pull */}
            <rect x="196" y="145" width="8" height="12" rx="2" fill="#555" stroke="#333" strokeWidth="0.5" />
          </>}

          {/* Back yoke seam */}
          {isBack && <path d="M 138,165 Q 200,150 262,165" stroke="rgba(0,0,0,0.15)" strokeWidth="1.5" fill="none" strokeDasharray="2 2" />}

          {/* Shoulder seams */}
          {!isSide && <>
            <path d={isBack ? 'M 138,128 Q 112,135 95,160' : 'M 138,128 Q 112,135 95,160'} stroke="rgba(0,0,0,0.15)" strokeWidth="1.5" fill="none" />
            <path d={isBack ? 'M 262,128 Q 288,135 305,160' : 'M 262,128 Q 288,135 305,160'} stroke="rgba(0,0,0,0.15)" strokeWidth="1.5" fill="none" />
          </>}

          {/* Pockets */}
          {!isBack && !isSide && <>
            {/* Chest pocket */}
            <path d="M 215,170 L 255,170 L 255,200 L 215,200 Z" fill="none" stroke="rgba(0,0,0,0.15)" strokeWidth="1" />
            <line x1="215" y1="170" x2="255" y2="170" stroke="rgba(0,0,0,0.2)" strokeWidth="1.5" />
            {/* Hand pockets */}
            <path d="M 120,230 Q 135,225 155,230 L 155,268 Q 135,272 120,268 Z" fill="none" stroke="rgba(0,0,0,0.12)" strokeWidth="1" />
            <path d="M 245,230 Q 265,225 280,230 L 280,268 Q 265,272 245,268 Z" fill="none" stroke="rgba(0,0,0,0.12)" strokeWidth="1" />
          </>}

          {/* Logo placement */}
          {!isBack && !isSide && <>
            <rect x="148" y="158" width="28" height="10" rx="2" fill="rgba(255,255,255,0.5)" />
            <text x="162" y="166" textAnchor="middle" fill="rgba(0,0,0,0.4)" fontSize="5" fontFamily="sans-serif" fontWeight="600">PATAGONIA</text>
          </>}

          {/* ── SLEEVES ── */}
          {isSide ? (
            <path d="M 160,135 C 140,145 125,180 120,220 L 118,280 C 118,288 125,292 135,290 L 148,290 C 155,288 158,282 156,275 L 168,180 C 168,160 165,140 160,135" fill={`url(#fabricDark-${product.id})`} />
          ) : (
            <>
              {/* Left sleeve */}
              <path d="M 138,132 C 108,140 88,170 78,210 L 68,290 C 66,300 75,305 90,302 L 112,298 C 120,295 122,288 120,278 L 115,195 C 118,165 125,145 138,132" fill={`url(#fabricDark-${product.id})`} />
              {/* Right sleeve */}
              <path d="M 262,132 C 292,140 312,170 322,210 L 332,290 C 334,300 325,305 310,302 L 288,298 C 280,295 278,288 280,278 L 285,195 C 282,165 275,145 262,132" fill={`url(#fabricDark-${product.id})`} />
              {/* Sleeve seam details */}
              <path d="M 98,200 L 112,298" stroke="rgba(0,0,0,0.1)" strokeWidth="1" fill="none" />
              <path d="M 302,200 L 288,298" stroke="rgba(0,0,0,0.1)" strokeWidth="1" fill="none" />
              {/* Cuffs */}
              <ellipse cx="79" cy="294" rx="22" ry="8" fill={product.accent} opacity="0.8" />
              <ellipse cx="321" cy="294" rx="22" ry="8" fill={product.accent} opacity="0.8" />
            </>
          )}

          {/* Hem ribbing */}
          <path d={isSide
            ? 'M 142,290 Q 180,304 220,290'
            : 'M 105,292 Q 200,310 295,292'
          } stroke={product.accent} strokeWidth="3" fill="none" opacity="0.7" />
        </g>

        {/* ── HANDS (skin) ── */}
        {!isSide && <>
          <ellipse cx="72" cy="305" rx="12" ry="8" fill={`url(#skin-${product.id})`} />
          <ellipse cx="328" cy="305" rx="12" ry="8" fill={`url(#skin-${product.id})`} />
        </>}

        {/* ── PANTS (dark) ── */}
        <path d={isSide
          ? 'M 148,296 L 145,440 C 144,455 150,460 170,460 L 210,460 C 220,460 225,455 224,440 L 220,296'
          : isBack
          ? 'M 135,298 L 128,445 C 126,460 140,468 170,468 L 200,465 L 230,468 C 260,468 274,460 272,445 L 265,298'
          : 'M 135,298 L 128,445 C 126,460 140,468 170,468 L 200,465 L 230,468 C 260,468 274,460 272,445 L 265,298'
        } fill="#2a2a2a" />
        {/* Pant center seam */}
        {!isSide && <line x1="200" y1="298" x2="200" y2="420" stroke="rgba(0,0,0,0.2)" strokeWidth="1" />}

        {/* ── SHOES ── */}
        {isSide ? (
          <ellipse cx="185" cy="465" rx="30" ry="10" fill="#1a1a1a" />
        ) : (
          <>
            <ellipse cx="155" cy="472" rx="28" ry="10" fill="#1a1a1a" />
            <ellipse cx="245" cy="472" rx="28" ry="10" fill="#1a1a1a" />
          </>
        )}

        {/* ── PRESSURE MAP LEGEND ── */}
        {showPressure && (
          <g transform="translate(340, 140)">
            <text x="0" y="-5" fontSize="7" fill="#666" fontFamily="sans-serif">Pressure</text>
            <rect x="0" y="0" width="12" height="120" rx="3" fill={`url(#pressure-${product.id})`} />
            <text x="16" y="10" fontSize="6" fill="#888" fontFamily="sans-serif">Loose</text>
            <text x="16" y="62" fontSize="6" fill="#888" fontFamily="sans-serif">Ideal</text>
            <text x="16" y="118" fontSize="6" fill="#888" fontFamily="sans-serif">Tight</text>
          </g>
        )}

        {/* ── MEASUREMENT ANNOTATIONS ── */}
        {!isSide && !showPressure && <>
          {/* Chest width */}
          <line x1="112" y1="180" x2="288" y2="180" stroke="#1059ab" strokeWidth="0.8" strokeDasharray="3 2" opacity="0.5" />
          <text x="200" y="176" textAnchor="middle" fontSize="7" fill="#1059ab" fontFamily="sans-serif" opacity="0.6">Chest: {product.id === 1 ? '107' : product.id === 2 ? '112' : product.id === 3 ? '110' : '104'} cm</text>
          {/* Length */}
          <line x1="300" y1="128" x2="300" y2="298" stroke="#1059ab" strokeWidth="0.8" strokeDasharray="3 2" opacity="0.5" />
          <text x="308" y="215" fontSize="7" fill="#1059ab" fontFamily="sans-serif" opacity="0.6" transform="rotate(90, 308, 215)">Length: {product.id === 1 ? '71' : product.id === 2 ? '74' : product.id === 3 ? '72' : '68'} cm</text>
        </>}
      </g>

      {/* View label */}
      <text x="200" y="590" textAnchor="middle" fontSize="9" fill="#aaa" fontFamily="sans-serif" letterSpacing="3">{view.toUpperCase()} VIEW</text>
    </svg>
  )
}

// Technical flat pattern SVG
function FlatPattern({ product }) {
  return (
    <svg viewBox="0 0 400 300" className="w-full h-full">
      <rect width="400" height="300" fill="#fafafa" />
      {/* Grid */}
      {Array.from({ length: 40 }).map((_, i) => (
        <React.Fragment key={`fp-${i}`}>
          <line x1={i * 10} y1="0" x2={i * 10} y2="300" stroke="#f5f5f5" strokeWidth="0.3" />
          <line x1="0" y1={i * 10} x2="400" y2={i * 10} stroke="#f5f5f5" strokeWidth="0.3" />
        </React.Fragment>
      ))}

      {/* Front panel */}
      <g transform="translate(30, 20)">
        <text x="60" y="-5" textAnchor="middle" fontSize="7" fill="#999" fontFamily="sans-serif">FRONT PANEL</text>
        <path d="M 20,0 L 100,0 L 110,15 L 115,80 L 118,180 Q 118,195 100,200 L 20,200 Q 2,195 2,180 L 5,80 L 10,15 Z"
          fill={product.color} opacity="0.3" stroke={product.color} strokeWidth="1" />
        {/* Dart lines */}
        <line x1="60" y1="0" x2="60" y2="200" stroke={product.color} strokeWidth="0.5" strokeDasharray="4 2" />
        {/* Pocket outline */}
        <rect x="65" y="55" width="35" height="30" rx="2" fill="none" stroke={product.color} strokeWidth="0.8" strokeDasharray="2 2" />
        <text x="82" y="73" textAnchor="middle" fontSize="5" fill={product.color}>pocket</text>
      </g>

      {/* Back panel */}
      <g transform="translate(170, 20)">
        <text x="60" y="-5" textAnchor="middle" fontSize="7" fill="#999" fontFamily="sans-serif">BACK PANEL</text>
        <path d="M 20,0 L 100,0 L 110,15 L 115,80 L 118,180 Q 118,195 100,200 L 20,200 Q 2,195 2,180 L 5,80 L 10,15 Z"
          fill={product.color} opacity="0.2" stroke={product.color} strokeWidth="1" />
        {/* Yoke line */}
        <path d="M 10,50 Q 60,40 110,50" stroke={product.color} strokeWidth="0.8" strokeDasharray="3 2" fill="none" />
        <text x="60" y="46" textAnchor="middle" fontSize="5" fill={product.color}>yoke seam</text>
      </g>

      {/* Sleeve */}
      <g transform="translate(310, 20)">
        <text x="35" y="-5" textAnchor="middle" fontSize="7" fill="#999" fontFamily="sans-serif">SLEEVE</text>
        <path d="M 5,0 L 65,0 L 72,15 Q 75,100 72,180 L 65,195 Q 35,200 5,195 L -2,180 Q -5,100 -2,15 Z"
          fill={product.color} opacity="0.25" stroke={product.color} strokeWidth="1" />
        {/* Sleeve seam */}
        <line x1="35" y1="0" x2="35" y2="195" stroke={product.color} strokeWidth="0.4" strokeDasharray="3 2" />
      </g>

      {/* Collar piece */}
      <g transform="translate(50, 240)">
        <text x="40" y="-5" textAnchor="middle" fontSize="7" fill="#999" fontFamily="sans-serif">COLLAR</text>
        <ellipse cx="40" cy="20" rx="50" ry="18" fill={product.accent} opacity="0.3" stroke={product.accent} strokeWidth="1" />
      </g>

      {/* Hood piece (if applicable) */}
      <g transform="translate(180, 235)">
        <text x="35" y="-5" textAnchor="middle" fontSize="7" fill="#999" fontFamily="sans-serif">HOOD</text>
        <path d="M 0,10 Q 0,-5 20,-5 L 50,-5 Q 70,-5 70,10 L 68,40 Q 55,50 35,52 Q 15,50 2,40 Z"
          fill={product.color} opacity="0.2" stroke={product.color} strokeWidth="1" />
      </g>

      {/* Grain line arrows */}
      <g transform="translate(320, 240)">
        <text x="20" y="-5" textAnchor="middle" fontSize="7" fill="#999" fontFamily="sans-serif">GRAIN</text>
        <line x1="20" y1="5" x2="20" y2="45" stroke="#ccc" strokeWidth="1" markerEnd="url(#arrowhead)" />
        <polygon points="16,42 20,50 24,42" fill="#ccc" />
      </g>
    </svg>
  )
}

// Winter sport athlete SVGs
function AlpineSkierSVG() {
  return (
    <svg viewBox="0 0 200 300" className="w-full h-full">
      <defs>
        <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#1a1a1a', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#000000', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="60" rx="20" ry="22" fill="url(#bodyGrad)" />
      <path d="M 100 82 Q 70 120 50 160 L 55 180 Q 65 200 75 240" stroke="url(#bodyGrad)" strokeWidth="18" fill="none" strokeLinecap="round" />
      <path d="M 100 82 Q 130 120 150 160 L 145 180 Q 135 200 125 240" stroke="url(#bodyGrad)" strokeWidth="18" fill="none" strokeLinecap="round" />
      <path d="M 70 100 Q 40 110 20 125" stroke="#333" strokeWidth="16" fill="none" strokeLinecap="round" />
      <path d="M 130 100 Q 160 110 180 125" stroke="#333" strokeWidth="16" fill="none" strokeLinecap="round" />
      <circle cx="100" cy="50" r="18" fill="#c9b8a3" />
    </svg>
  )
}

function SnowboarderSVG() {
  return (
    <svg viewBox="0 0 200 300" className="w-full h-full">
      <defs>
        <linearGradient id="boardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#1059ab', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#0a3a7a', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="50" r="18" fill="#c9b8a3" />
      <path d="M 100 68 Q 90 100 85 140 Q 82 160 80 200" stroke="#1a1a1a" strokeWidth="20" fill="none" strokeLinecap="round" />
      <path d="M 100 68 Q 110 100 115 140 Q 118 160 120 200" stroke="#1a1a1a" strokeWidth="20" fill="none" strokeLinecap="round" />
      <path d="M 75 120 Q 50 130 40 145" stroke="#333" strokeWidth="16" fill="none" strokeLinecap="round" />
      <path d="M 125 120 Q 150 130 160 145" stroke="#333" strokeWidth="16" fill="none" strokeLinecap="round" />
      <ellipse cx="100" cy="220" rx="50" ry="12" fill="url(#boardGrad)" opacity="0.8" />
      <path d="M 60 95 Q 50 110 55 125 L 140 110 Q 150 95 140 80 Z" fill="#1a1a1a" opacity="0.6" />
    </svg>
  )
}

function XCSkierSVG() {
  return (
    <svg viewBox="0 0 200 300" className="w-full h-full">
      <defs>
        <linearGradient id="xcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#2a2a2a', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#000000', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="55" rx="18" ry="20" fill="#c9b8a3" />
      <path d="M 95 75 L 85 160 L 80 240" stroke="url(#xcGrad)" strokeWidth="17" fill="none" strokeLinecap="round" />
      <path d="M 105 75 L 115 160 L 120 240" stroke="url(#xcGrad)" strokeWidth="17" fill="none" strokeLinecap="round" />
      <path d="M 70 95 L 35 130 L 30 145" stroke="#444" strokeWidth="14" fill="none" strokeLinecap="round" />
      <path d="M 130 95 L 165 130 L 170 145" stroke="#444" strokeWidth="14" fill="none" strokeLinecap="round" />
      <path d="M 80 240 L 50 260" stroke="#555" strokeWidth="12" fill="none" strokeLinecap="round" />
      <path d="M 120 240 L 150 260" stroke="#555" strokeWidth="12" fill="none" strokeLinecap="round" />
    </svg>
  )
}

function IceClimberSVG() {
  return (
    <svg viewBox="0 0 200 300" className="w-full h-full">
      <defs>
        <linearGradient id="climbGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#4a7c59', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#2a4a39', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="50" rx="18" ry="20" fill="#c9b8a3" />
      <path d="M 100 70 L 95 140 L 92 220" stroke="url(#climbGrad)" strokeWidth="19" fill="none" strokeLinecap="round" />
      <path d="M 100 70 L 105 140 L 108 220" stroke="url(#climbGrad)" strokeWidth="19" fill="none" strokeLinecap="round" />
      <path d="M 80 100 L 50 130 L 45 160" stroke="#1a1a1a" strokeWidth="15" fill="none" strokeLinecap="round" />
      <path d="M 120 100 L 150 130 L 155 160" stroke="#1a1a1a" strokeWidth="15" fill="none" strokeLinecap="round" />
      <path d="M 92 220 L 70 270" stroke="#222" strokeWidth="13" fill="none" strokeLinecap="round" />
      <path d="M 108 220 L 130 270" stroke="#222" strokeWidth="13" fill="none" strokeLinecap="round" />
      <circle cx="50" cy="130" r="6" fill="#b8c5d6" opacity="0.6" />
      <circle cx="150" cy="130" r="6" fill="#b8c5d6" opacity="0.6" />
    </svg>
  )
}

function ProductPage() {
  const [selectedProduct, setSelectedProduct] = useState(0)
  const product = products[selectedProduct]
  const [viewMode, setViewMode] = useState('3d') // '3d', 'flat', 'pressure'
  const [viewAngle, setViewAngle] = useState('front') // 'front', 'back', 'side'
  const [showWireframe, setShowWireframe] = useState(false)
  const [showPressure, setShowPressure] = useState(false)
  const [selectedSize, setSelectedSize] = useState('M')

  const fitData = {
    XS: { chest: 89, waist: 71, hip: 94, ease: 'Slim' },
    S:  { chest: 97, waist: 79, hip: 102, ease: 'Regular' },
    M:  { chest: 107, waist: 89, hip: 112, ease: 'Regular' },
    L:  { chest: 117, waist: 99, hip: 122, ease: 'Relaxed' },
    XL: { chest: 127, waist: 109, hip: 132, ease: 'Relaxed' },
  }
  const fit = fitData[selectedSize]

  return (
    <div className="space-y-8">
      <style>{`
        @keyframes snowfall {
          0% {
            transform: translateY(-10vh) translateX(0);
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) translateX(100px);
            opacity: 0;
          }
        }
        .snowflake {
          position: absolute;
          width: 8px;
          height: 8px;
          background: white;
          border-radius: 50%;
          opacity: 0.8;
          animation: snowfall linear infinite;
        }
      `}</style>

      {/* ── VSTITCHER-INSPIRED HEADER ── */}
      <div>
        <div className="flex items-center gap-3 mb-1">
          <h2 className="text-2xl font-light text-black tracking-tight">Digital Product Creation</h2>
          <span className="text-[9px] px-2 py-0.5 bg-black text-white rounded font-medium uppercase tracking-wider">VStitcher-Style</span>
        </div>
        <p className="text-gray-400 text-sm">3D garment fit simulation · Pattern engineering · Pressure mapping · Inspired by Browzwear VStitcher</p>
      </div>

      {/* ── TOOLBAR ── */}
      <div className="bg-white rounded-lg border border-gray-200 p-3 flex flex-wrap items-center gap-3">
        {/* Product selector */}
        <div className="flex gap-1.5">
          {products.map((p, i) => (
            <button key={p.id} onClick={() => setSelectedProduct(i)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-[11px] font-medium transition-all border
                ${selectedProduct === i ? 'bg-black text-white border-black' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400'}`}>
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: p.color }} />
              {p.name.split(' ')[0]}
            </button>
          ))}
        </div>

        <div className="w-px h-6 bg-gray-200" />

        {/* View angle */}
        <div className="flex gap-1">
          {['front', 'back', 'side'].map(v => (
            <button key={v} onClick={() => setViewAngle(v)}
              className={`px-2.5 py-1.5 rounded text-[10px] font-medium uppercase tracking-wider border transition-all
                ${viewAngle === v ? 'bg-gray-900 text-white border-gray-900' : 'bg-white text-gray-400 border-gray-200 hover:border-gray-400'}`}>
              {v}
            </button>
          ))}
        </div>

        <div className="w-px h-6 bg-gray-200" />

        {/* Toggles */}
        <button onClick={() => setShowWireframe(!showWireframe)}
          className={`px-2.5 py-1.5 rounded text-[10px] font-medium border transition-all
            ${showWireframe ? 'bg-pat-blue text-white border-pat-blue' : 'bg-white text-gray-400 border-gray-200'}`}>
          Mesh
        </button>
        <button onClick={() => setShowPressure(!showPressure)}
          className={`px-2.5 py-1.5 rounded text-[10px] font-medium border transition-all
            ${showPressure ? 'bg-pat-orange text-white border-pat-orange' : 'bg-white text-gray-400 border-gray-200'}`}>
          Pressure
        </button>
        <button onClick={() => setViewMode(viewMode === '3d' ? 'flat' : '3d')}
          className={`px-2.5 py-1.5 rounded text-[10px] font-medium border transition-all
            ${viewMode === 'flat' ? 'bg-gray-700 text-white border-gray-700' : 'bg-white text-gray-400 border-gray-200'}`}>
          {viewMode === 'flat' ? '3D View' : 'Flat Pattern'}
        </button>

        <div className="w-px h-6 bg-gray-200" />

        {/* Size selector */}
        <div className="flex gap-1">
          {['XS','S','M','L','XL'].map(s => (
            <button key={s} onClick={() => setSelectedSize(s)}
              className={`w-8 h-8 rounded text-[10px] font-medium border transition-all
                ${selectedSize === s ? 'bg-black text-white border-black' : 'bg-white text-gray-400 border-gray-200 hover:border-gray-400'}`}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* ── MAIN SIMULATION AREA ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">

        {/* Left: 3D / Flat Viewer */}
        <div className="lg:col-span-7 bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="bg-gray-50 px-4 py-2 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400" />
              <span className="text-[10px] text-gray-500 font-medium uppercase tracking-widest">
                {viewMode === 'flat' ? 'Pattern Editor' : 'Fit Simulation'} — {product.name}
              </span>
            </div>
            <span className="text-[9px] text-gray-400">Size {selectedSize} · {fit.ease} Fit</span>
          </div>
          <div className="p-4" style={{ minHeight: 520 }}>
            {viewMode === 'flat' ? (
              <FlatPattern product={product} />
            ) : (
              <MannequinWithGarment
                product={product}
                view={viewAngle}
                showWireframe={showWireframe}
                showPressure={showPressure}
              />
            )}
          </div>
          <div className="px-4 py-2 border-t border-gray-100 bg-gray-50 flex items-center justify-between">
            <span className="text-[9px] text-gray-400">Simulated fit · Not actual garment rendering</span>
            <div className="flex gap-3 text-[9px] text-gray-400">
              <span>Polygons: ~12,400</span>
              <span>Fabric sim: 60fps</span>
              <span>Collision: ON</span>
            </div>
          </div>
        </div>

        {/* Right: Properties Panel */}
        <div className="lg:col-span-5 space-y-4">

          {/* Garment Spec */}
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <h4 className="text-[10px] text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2">
              <Palette size={12} /> Garment Properties
            </h4>
            <div className="space-y-2.5">
              <div className="flex justify-between text-xs"><span className="text-gray-500">Style</span><span className="text-black font-medium">{product.name}</span></div>
              <div className="flex justify-between text-xs"><span className="text-gray-500">Line</span><span className="text-black">{product.line} · {product.season}</span></div>
              <div className="flex justify-between text-xs"><span className="text-gray-500">Material</span><span className="text-black text-right max-w-[200px]">{product.material}</span></div>
              <div className="flex justify-between text-xs"><span className="text-gray-500">Weight</span><span className="text-black">{product.weight}</span></div>
              <div className="flex justify-between text-xs"><span className="text-gray-500">Finish</span><span className="text-black">{product.fill}</span></div>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-gray-100">
              {product.features.map((f, i) => (
                <span key={i} className="text-[9px] px-2 py-0.5 border border-gray-200 rounded text-gray-500 uppercase tracking-wider">{f}</span>
              ))}
            </div>
          </div>

          {/* Fit Measurements */}
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <h4 className="text-[10px] text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2">
              <Ruler size={12} /> Fit Measurements — Size {selectedSize}<SimTag />
            </h4>
            <div className="space-y-2">
              {[
                { label: 'Chest', val: fit.chest, max: 140 },
                { label: 'Waist', val: fit.waist, max: 140 },
                { label: 'Hip', val: fit.hip, max: 140 },
              ].map((m, i) => (
                <div key={i}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-500">{m.label}</span>
                    <span className="font-medium text-black">{m.val} cm</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-1.5">
                    <div className="bg-black rounded-full h-1.5 transition-all" style={{ width: `${(m.val / m.max) * 100}%` }} />
                  </div>
                </div>
              ))}
              <div className="flex justify-between text-xs pt-1"><span className="text-gray-500">Fit Type</span><span className="font-medium text-black">{fit.ease}</span></div>
            </div>
          </div>

          {/* Fabric Simulation Properties */}
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <h4 className="text-[10px] text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2">
              <Zap size={12} /> Fabric Simulation<SimTag />
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between"><span className="text-gray-500">Stretch (warp)</span><span className="text-black">2.8%</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Stretch (weft)</span><span className="text-black">3.2%</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Bending stiffness</span><span className="text-black">{product.id <= 2 ? '0.42 N·m' : '0.28 N·m'}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Drape coefficient</span><span className="text-black">{product.id <= 2 ? '0.68' : '0.52'}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Thickness</span><span className="text-black">{product.id === 1 ? '1.8mm' : product.id === 2 ? '1.2mm' : product.id === 3 ? '2.4mm' : '0.6mm'}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Friction</span><span className="text-black">0.35 μ</span></div>
            </div>
          </div>

          {/* Sustainability */}
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <h4 className="text-[10px] text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2">
              <Leaf size={12} /> Sustainability<SimTag />
            </h4>
            <div className="space-y-2">
              {[
                { label: 'Recycled Content', value: product.sustainability.recycledContent },
                { label: 'Repairability', value: product.sustainability.repairability },
                { label: 'Carbon Reduction', value: product.sustainability.carbonReduction },
              ].map((m, i) => (
                <div key={i}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-500">{m.label}</span>
                    <span className="font-medium text-black">{m.value}%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-1.5">
                    <div className="rounded-full h-1.5 transition-all" style={{ width: `${m.value}%`, background: m.value >= 90 ? '#4a7c59' : '#000' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Section B: Winter Olympics 2026 Collection */}
      <div className="mt-12 space-y-6 relative">
        {/* Snowflake animations */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-lg">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="snowflake"
              style={{
                left: `${Math.random() * 100}%`,
                animationDuration: `${3 + Math.random() * 4}s`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            />
          ))}
        </div>

        {/* Hero Banner */}
        <div className="relative bg-gradient-to-r from-black via-gray-900 to-black rounded-lg overflow-hidden p-12 text-white">
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(255,255,255,.1) 2px, rgba(255,255,255,.1) 4px)',
            pointerEvents: 'none'
          }} />
          <div className="relative z-10 text-center">
            <p className="text-[10px] uppercase tracking-widest text-white/60 mb-2">Winter Collection</p>
            <h2 className="text-4xl font-light tracking-tight mb-2">Winter Olympics 2026</h2>
            <h3 className="text-xl text-white/80">Milano Cortina · Outfitting Athletes for the Elements</h3>
          </div>
        </div>

        {/* Sport Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              title: 'Alpine Skiing',
              icon: AlpineSkierSVG,
              product: 'Nano Puff Jacket',
              description: 'Lightweight insulation for high-speed descents. Windproof, water-resistant, highly compressible.',
              temp: '-15 to -5°C',
              color: '#2d2d2d',
              accent: '#1059ab'
            },
            {
              title: 'Snowboarding',
              icon: SnowboarderSVG,
              product: 'Torrentshell 3L',
              description: 'Waterproof 3-layer shell for all-mountain riding. Breathable with PFAS-free DWR treatment.',
              temp: '-10 to 0°C',
              color: '#1059ab',
              accent: '#84bcec'
            },
            {
              title: 'Cross-Country Skiing',
              icon: XCSkierSVG,
              product: 'Capilene Cool',
              description: 'Moisture-wicking baselayer for endurance events. Quick-dry with UPF 50+ protection.',
              temp: '-20 to -10°C',
              color: '#fb6526',
              accent: '#f9a971'
            },
            {
              title: 'Ice Climbing',
              icon: IceClimberSVG,
              product: 'Better Sweater',
              description: 'Durable fleece for layering in extreme cold. Puncture-resistant for technical climbing.',
              temp: '-30 to -20°C',
              color: '#4a7c59',
              accent: '#6b8f71'
            }
          ].map((sport, i) => {
            const Icon = sport.icon
            return (
              <div key={i} className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:border-gray-400 transition-colors">
                <div className="relative h-80 bg-gradient-to-br" style={{ background: `linear-gradient(135deg, ${sport.color} 0%, ${sport.accent} 100%)` }}>
                  <div className="absolute inset-0 flex items-center justify-center p-6 text-white">
                    <div className="w-32 h-48">
                      <Icon />
                    </div>
                  </div>
                  <div className="absolute top-3 right-3 bg-white/90 text-black text-xs px-3 py-1 rounded-full font-medium">
                    {sport.temp}
                  </div>
                </div>
                <div className="p-5">
                  <h4 className="text-lg font-medium text-black mb-1">{sport.title}</h4>
                  <p className="text-sm text-black font-semibold mb-2">{sport.product}</p>
                  <p className="text-sm text-gray-600 leading-relaxed">{sport.description}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Collection Info */}
        <div className="bg-black rounded-lg p-8 text-white">
          <h3 className="text-xl font-medium mb-3">Performance Meets Sustainability</h3>
          <p className="text-white/70 leading-relaxed max-w-2xl">
            Every garment in this collection is engineered for elite athletes while honoring Patagonia's commitment to the planet. 100% of profits from Winter Olympics gear sales support environmental conservation efforts in the Alps and beyond.
          </p>
          <div className="mt-6 grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-2xl font-light">100%</p>
              <p className="text-xs text-white/60">Recycled Materials</p>
            </div>
            <div>
              <p className="text-2xl font-light">50%+</p>
              <p className="text-xs text-white/60">Less Waste vs. 2015</p>
            </div>
            <div>
              <p className="text-2xl font-light">$1M+</p>
              <p className="text-xs text-white/60">Environmental Grants</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function CompetitivePage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-light text-black tracking-tight">Competitive Landscape</h2>
        <p className="text-gray-400 text-sm mt-1">Technology capability benchmarking · 2024 revenue data</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg p-5 border border-gray-200">
          <h3 className="text-sm font-medium text-black mb-4">2024 Revenue ($B) <span className="text-[10px] font-normal text-gray-400">*Patagonia est.</span></h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={competitorRevenue}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#a0a0a0" />
              <YAxis tick={{ fontSize: 11 }} stroke="#a0a0a0" />
              <Tooltip content={({ payload }) => {
                if (!payload?.[0]) return null
                const d = payload[0].payload
                return (
                  <div className="bg-white p-3 rounded-lg shadow-lg border text-xs">
                    <p className="font-medium">{d.name}</p>
                    <p>Revenue: ${d.revenue}B · Growth: {d.growth > 0 ? '+' : ''}{d.growth}%</p>
                    <p>DTC Mix: {d.dtcMix}%</p>
                  </div>
                )
              }} />
              <Bar dataKey="revenue" radius={[4, 4, 0, 0]}>
                {competitorRevenue.map((c, i) => <Cell key={i} fill={c.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg p-5 border border-gray-200">
          <h3 className="text-sm font-medium text-black mb-4">Technology Capability Radar<SimTag /></h3>
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart data={competitorData}>
              <PolarGrid stroke="#e5e5e5" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10 }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 9 }} />
              <Radar name="Patagonia" dataKey="Patagonia" stroke="#000000" fill="#000000" fillOpacity={0.15} strokeWidth={2} />
              <Radar name="North Face" dataKey="NorthFace" stroke="#1059ab" fill="#1059ab" fillOpacity={0.05} strokeWidth={1} />
              <Radar name="REI" dataKey="REI" stroke="#84bcec" fill="#84bcec" fillOpacity={0.05} strokeWidth={1} />
              <Radar name="Arc'teryx" dataKey="ArcTeryx" stroke="#fb6526" fill="#fb6526" fillOpacity={0.05} strokeWidth={1} />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-4 mt-2">
            {[{name:'Patagonia',c:'#000'},{name:'North Face',c:'#1059ab'},{name:'REI',c:'#84bcec'},{name:"Arc'teryx",c:'#fb6526'}].map(x => (
              <div key={x.name} className="flex items-center gap-1.5 text-[10px] text-gray-500">
                <div className="w-2.5 h-2.5 rounded-full" style={{background:x.c}} />{x.name}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-lg p-5 border border-gray-200">
          <h3 className="text-sm font-medium text-black mb-3 flex items-center gap-2"><Shield size={14} /> Competitive Moats</h3>
          <ul className="space-y-2.5">
            {['100% of profits fund environmental causes via Holdfast Collective', 'Worn Wear: First-mover in branded circular economy (est. 2013)', 'Footprint Chronicles: Most transparent supply chain (est. 2007)', 'Material innovation: NetPlus® recycled nets, Yulex® rubber', 'B Corp score of 166 · Fair Trade: $37M+ premiums'].map((s, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                <CheckCircle2 size={14} className="text-black mt-0.5 flex-shrink-0" strokeWidth={1.5} />{s}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-white rounded-lg p-5 border border-gray-200">
          <h3 className="text-sm font-medium text-black mb-3 flex items-center gap-2"><Target size={14} /> Gap Analysis</h3>
          <ul className="space-y-2.5">
            {[
              { text: "Digital commerce: Arc'teryx 70%+ DTC with 42.7% growth", u: 'high' },
              { text: "AI/Data: 44% apparel AI adoption — Patagonia lags on predictive analytics", u: 'high' },
              { text: "Store network: TNF planning 300 stores, Arc'teryx doubling to 300", u: 'medium' },
              { text: "Cloud PLM: Competitors adopting Centric+Contentserv (€220M) with AI", u: 'medium' },
              { text: "3D product creation: Browzwear adoption rising (50% sample reduction)", u: 'low' },
            ].map((s, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                <div className={`w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 ${s.u === 'high' ? 'bg-black' : s.u === 'medium' ? 'bg-gray-400' : 'bg-gray-200'}`} />
                {s.text}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-white rounded-lg p-5 border border-gray-200">
        <h3 className="text-sm font-medium text-black mb-3">Competitor Reference</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead><tr className="border-b border-gray-200">
              {['Company','Revenue','Growth','DTC','Key Tech Move','Sustainability'].map(h => (
                <th key={h} className="text-left py-2 px-2 font-medium text-gray-400 uppercase tracking-widest text-[10px]">{h}</th>
              ))}
            </tr></thead>
            <tbody>
              {[
                { n: 'North Face', r: '$3.7B', g: '+19%', d: '47%', t: '18.5M XPLR PASS loyalty, 300 new stores', s: '55% Scope 1&2 cut by 2030' },
                { n: "Arc'teryx", r: '$2.0B', g: '+36%', d: '70%+', t: 'AI product optimization, DTC-first', s: '90% Scope 1&2 cut, ReBird circular' },
                { n: 'REI', r: '$3.53B', g: '-6.2%', d: '100%', t: 'New CTO 2024, Peak 28 strategy', s: 'First US retailer: zero waste' },
                { n: 'Columbia', r: '$3.36B', g: '-3.4%', d: '~35%', t: 'Omni-Heat, 24 localized e-commerce', s: 'ACCELERATE strategy' },
              ].map((c, i) => (
                <tr key={i} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="py-2.5 px-2 font-medium text-black">{c.n}</td>
                  <td className="py-2.5 px-2">{c.r}</td>
                  <td className={`py-2.5 px-2 font-medium ${c.g.startsWith('+') ? 'text-black' : 'text-gray-400'}`}>{c.g}</td>
                  <td className="py-2.5 px-2">{c.d}</td>
                  <td className="py-2.5 px-2 text-gray-500 max-w-[180px]">{c.t}</td>
                  <td className="py-2.5 px-2 text-gray-500 max-w-[180px]">{c.s}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function ResearchPage() {
  const [sortBy, setSortBy] = useState('mentions')
  const sorted = [...userResearchThemes].sort((a, b) => {
    if (sortBy === 'severity') {
      const sev = { high: 3, medium: 2, low: 1, neutral: 0 }
      return (sev[b.severity] || 0) - (sev[a.severity] || 0) || b.mentions - a.mentions
    }
    return b.mentions - a.mentions
  })
  const sentimentStyles = { positive: 'border-black text-black', negative: 'border-gray-300 text-gray-500', neutral: 'border-gray-200 text-gray-400' }
  const severityDots = { high: 'bg-black', medium: 'bg-gray-400', low: 'bg-gray-200' }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-light text-black tracking-tight">User Research Synthesis</h2>
        <p className="text-gray-400 text-sm mt-1">161 data points · 7 personas · Mapped to roadmap<SimTag /></p>
      </div>

      <div className="flex gap-2">
        {['mentions', 'severity'].map(s => (
          <button key={s} onClick={() => setSortBy(s)}
            className={`px-3 py-1.5 rounded text-xs font-medium capitalize border transition-all
              ${sortBy === s ? 'bg-black text-white border-black' : 'bg-white text-gray-400 border-gray-200'}`}>
            By {s}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        {sorted.map((item, i) => (
          <div key={i} className="bg-white rounded-lg p-4 border border-gray-200 hover:border-gray-300 transition-colors">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-start gap-3">
                <div className={`w-2 h-2 rounded-full mt-1.5 ${severityDots[item.severity]}`} />
                <h4 className="text-sm text-black">{item.theme}</h4>
              </div>
              <span className={`text-[10px] px-2 py-0.5 rounded border font-medium uppercase tracking-wider ml-3 ${sentimentStyles[item.sentiment]}`}>{item.sentiment}</span>
            </div>
            <div className="flex items-center gap-4 text-xs text-gray-400 ml-5">
              <span>{item.mentions} mentions</span>
              <span>{item.persona}</span>
              <span className="text-black font-medium">{item.roadmapLink}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg p-4 border border-black">
          <p className="text-[10px] font-medium text-gray-400 uppercase tracking-widest mb-2">Top Pain Point</p>
          <p className="text-sm text-gray-700">Product Creation teams cite slow material lookup as #1 bottleneck (34 mentions). Validates P0 for Materials DB v2.</p>
        </div>
        <div className="bg-white rounded-lg p-4 border border-gray-300">
          <p className="text-[10px] font-medium text-gray-400 uppercase tracking-widest mb-2">Emerging Priority</p>
          <p className="text-sm text-gray-700">31 mentions of real-time tracking + EU DPP requirements validate accelerating Traceability Platform to P1.</p>
        </div>
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <p className="text-[10px] font-medium text-gray-400 uppercase tracking-widest mb-2">Validated Success</p>
          <p className="text-sm text-gray-700">POS improvements and content pipeline drive positive sentiment. Continue investment and share wins internally.</p>
        </div>
      </div>
    </div>
  )
}

function AboutPage() {
  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h2 className="text-2xl font-light text-black tracking-tight">About This Project</h2>
        <p className="text-gray-400 text-sm mt-1">Portfolio project for Senior Technical Product Manager</p>
      </div>

      <div className="bg-white rounded-lg p-6 border border-gray-200 space-y-4">
        <p className="text-sm text-gray-600 leading-relaxed">
          This interactive dashboard demonstrates six core responsibilities from the Patagonia Product Technology
          Senior TPM role using publicly available data, industry research, and synthesized insights.
        </p>
        <div className="space-y-3">
          {[
            { t: 'Vision & Roadmaps', d: 'RICE-prioritized roadmap with 9 initiatives spanning EU regulation, AI/ML, circular economy, and PLM modernization.' },
            { t: 'Analysis & Measurement', d: 'KPIs tracking environmental targets (SBTi-verified), platform adoption, and revenue mix.' },
            { t: 'User-Centricity', d: '161 data points across 7 personas, each mapped to a roadmap initiative.' },
            { t: 'Competitive Landscape', d: "Benchmarked against North Face, Arc'teryx, REI, and Columbia on technology capabilities." },
            { t: 'Technical Expertise', d: 'Tech stack recommendations informed by Browzwear, Carbonfact, PTC, and Centric research.' },
            { t: 'Product Visualization', d: '3D garment rendering demonstrating digital product creation — reducing physical samples by 50%+.' },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-2.5">
              <CheckCircle2 size={14} className="text-black mt-1 flex-shrink-0" strokeWidth={1.5} />
              <div>
                <p className="text-sm font-medium text-black">{item.t}</p>
                <p className="text-sm text-gray-500">{item.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-lg p-6 border border-gray-200">
        <h3 className="text-[10px] text-gray-400 uppercase tracking-widest mb-3">Research Sources</h3>
        <div className="grid grid-cols-2 gap-1.5 text-xs text-gray-500">
          {['Patagonia Work in Progress Report', 'B Corp Assessment (Score: 166)', 'EU ESPR Regulation 2024/1781', "Arc'teryx Climate Report", 'VF Corp / TNF investor reports', 'REI 2024 Impact Report', 'Columbia Q4 2024 earnings', 'Morgan Stanley AI research', 'Carbonfact, Browzwear, PTC reports', 'Ellen MacArthur Foundation'].map((s, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-1 h-1 bg-gray-300 rounded-full" />{s}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-black rounded-lg p-6 text-white">
        <h3 className="font-medium text-lg">Built by Trung Vu</h3>
        <p className="text-sm text-white/60 leading-relaxed mt-2">
          Start with research and data, prioritize ruthlessly using frameworks, connect every initiative
          to user needs and business outcomes, and communicate strategy visually for cross-functional alignment.
        </p>
        <p className="text-xs text-white/30 mt-4">React · Three.js · Recharts · Tailwind CSS · Vite</p>
      </div>
    </div>
  )
}

// ─── APP ──────────────────────────────────────────────────────────────

const pages = [
  { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
  { id: 'roadmap', label: 'Roadmap', icon: Map, badge: '9' },
  { id: 'product', label: 'Product', icon: Box },
  { id: 'competitive', label: 'Competitive', icon: Target },
  { id: 'research', label: 'Research', icon: Users },
  { id: 'about', label: 'About', icon: Info },
]

export default function App() {
  const [page, setPage] = useState('dashboard')

  const renderPage = () => {
    switch (page) {
      case 'dashboard': return <DashboardPage />
      case 'roadmap': return <RoadmapPage />
      case 'product': return <ProductPage />
      case 'competitive': return <CompetitivePage />
      case 'research': return <ResearchPage />
      case 'about': return <AboutPage />
      default: return <DashboardPage />
    }
  }

  return (
    <div className="flex h-screen bg-white">
      {/* Sidebar — Patagonia.com inspired minimal */}
      <aside className="w-56 border-r border-gray-200 flex flex-col flex-shrink-0 bg-white">
        <div className="p-5 border-b border-gray-200">
          <div className="flex items-center gap-2.5">
            <Mountain size={20} className="text-black" strokeWidth={1.5} />
            <div>
              <h1 className="text-black font-semibold text-sm tracking-tight">patagonia</h1>
              <p className="text-gray-400 text-[10px] uppercase tracking-widest">Product Technology</p>
            </div>
          </div>
        </div>
        <nav className="py-2 flex-1">
          {pages.map(p => (
            <NavItem key={p.id} icon={p.icon} label={p.label} active={page === p.id}
              onClick={() => setPage(p.id)} badge={p.badge} />
          ))}
        </nav>
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-white text-[10px] font-semibold tracking-wide">TV</div>
            <div>
              <p className="text-black text-xs font-medium">Trung Vu</p>
              <p className="text-gray-400 text-[10px]">Sr. Technical PM</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-auto">
        <div className="p-8 max-w-6xl">
          {renderPage()}
        </div>
      </main>
    </div>
  )
}
