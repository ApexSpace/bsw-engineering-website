import { useState, type FC } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const products = [
  {
    id: 0,
    name: "Pressure Vessels",
    subtitle: "ASME-Certified High-Pressure Containment",
    description:
      "Engineered to withstand extreme pressure and temperature differentials. Our ASME-certified vessels are manufactured to exact specifications for oil & gas, chemical processing, and power generation industries.",
    specs: [
      "Operating Pressure: Up to 3,000 PSI",
      "Temperature Range: -50°C to +450°C",
      "ASME Section VIII Div. 1 & 2",
      "Carbon, Alloy & Stainless Steel",
    ],
    link: "/engineering/pressure-vessels",
    visual: "pressure-vessel",
    stat: { value: "3,000", unit: "PSI", label: "Max Operating Pressure" },
  },
  {
    id: 1,
    name: "Storage Tanks",
    subtitle: "Industrial-Scale Liquid & Gas Storage",
    description:
      "Large-capacity storage tanks designed for petroleum, chemical, and water storage applications. Built to API 650, API 620, and AWWA D100 standards with full corrosion protection systems.",
    specs: [
      "Capacity: 1,000 – 50,000 BBL",
      "API 650 / API 620 Compliant",
      "Floating & Fixed Roof Options",
      "Internal Lining & Cathodic Protection",
    ],
    link: "/engineering/storage-tanks",
    visual: "storage-tank",
    stat: { value: "50,000", unit: "BBL", label: "Max Capacity" },
  },
  {
    id: 2,
    name: "Conveyor Systems",
    subtitle: "Heavy-Duty Material Handling Solutions",
    description:
      "Purpose-built conveyor and material handling systems for mining, ports, and bulk processing facilities. Continuous-duty rated drives with real-time monitoring integration.",
    specs: [
      "Belt Width: 600mm – 2,400mm",
      "Capacity: Up to 8,000 TPH",
      "Custom Incline / Decline Options",
      "PLC-Controlled Drive Systems",
    ],
    link: "/engineering/conveyor-systems",
    visual: "conveyor",
    stat: { value: "8,000", unit: "TPH", label: "Max Throughput" },
  },
  {
    id: 3,
    name: "Structural Steel",
    subtitle: "Custom Fabricated Steel Structures",
    description:
      "Precision-fabricated structural steel for industrial buildings, platforms, mezzanines, pipe racks, and heavy equipment support structures. Full project delivery from design to erection.",
    specs: [
      "AS/NZS 3678 Grade 250 & 350",
      "Full 3D BIM Modeling",
      "Hot-Dip Galvanising Available",
      "On-Site Erection & Inspection",
    ],
    link: "/engineering/structural-steel",
    visual: "structural",
    stat: { value: "Grade 350", unit: "", label: "Steel Standard" },
  },
];

// --- SVG Illustrations ---

function PressureVesselSVG() {
  return (
    <svg viewBox="0 0 240 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-[320px]">
      {/* Glow */}
      <ellipse cx="120" cy="160" rx="80" ry="110" fill="#9A0A0A" opacity="0.08" />
      {/* Main body */}
      <rect x="70" y="80" width="100" height="160" rx="6" fill="#2a2a2a" stroke="#444" strokeWidth="1.5" />
      {/* Top cap */}
      <ellipse cx="120" cy="80" rx="50" ry="22" fill="#6E0404" stroke="#9A0A0A" strokeWidth="1.5" />
      {/* Bottom cap */}
      <ellipse cx="120" cy="240" rx="50" ry="22" fill="#6E0404" stroke="#9A0A0A" strokeWidth="1.5" />
      {/* Flange bands */}
      {[110, 160, 210].map((y, i) => (
        <rect key={i} x="66" y={y - 5} width="108" height="10" rx="2" fill="#555" stroke="#777" strokeWidth="0.5" />
      ))}
      {/* Red accent stripe */}
      <rect x="70" y="150" width="100" height="4" fill="#9A0A0A" opacity="0.8" />
      {/* Top nozzle */}
      <rect x="113" y="52" width="14" height="30" rx="3" fill="#888" stroke="#aaa" strokeWidth="1" />
      <rect x="108" y="48" width="24" height="8" rx="2" fill="#666" />
      {/* Side nozzle */}
      <rect x="165" y="130" width="28" height="12" rx="3" fill="#888" stroke="#aaa" strokeWidth="1" />
      <rect x="188" y="128" width="8" height="16" rx="2" fill="#666" />
      {/* Highlight */}
      <rect x="78" y="88" width="6" height="145" rx="3" fill="#fff" opacity="0.06" />
      {/* Bolt details */}
      {[95, 110, 175, 190].map((y, i) => (
        <circle key={i} cx={i < 2 ? 76 : 164} cy={y} r="3" fill="#666" stroke="#888" strokeWidth="0.5" />
      ))}
    </svg>
  );
}

function StorageTankSVG() {
  return (
    <svg viewBox="0 0 280 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-[300px]">
      {/* Glow */}
      <ellipse cx="140" cy="160" rx="100" ry="90" fill="#9A0A0A" opacity="0.07" />
      {/* Base */}
      <rect x="50" y="240" width="180" height="16" rx="4" fill="#444" />
      {/* Main cylinder */}
      <rect x="60" y="100" width="160" height="145" rx="4" fill="#2a2a2a" stroke="#444" strokeWidth="1.5" />
      {/* Horizontal bands */}
      {[130, 165, 200].map((y, i) => (
        <rect key={i} x="58" y={y} width="164" height="7" rx="1" fill="#555" stroke="#666" strokeWidth="0.5" />
      ))}
      {/* Conical roof */}
      <polygon points="140,50 220,102 60,102" fill="#6E0404" stroke="#9A0A0A" strokeWidth="1.5" />
      {/* Roof highlight */}
      <polygon points="140,55 155,102 140,102" fill="#fff" opacity="0.06" />
      {/* Vent pipe */}
      <rect x="160" y="50" width="10" height="30" rx="3" fill="#888" />
      <rect x="156" y="46" width="18" height="8" rx="2" fill="#666" />
      {/* Staircase */}
      <rect x="212" y="100" width="6" height="145" fill="#888" opacity="0.6" />
      {[115, 135, 155, 175, 195, 215, 235].map((y, i) => (
        <rect key={i} x="197" y={y} width="15" height="3" fill="#888" opacity="0.5" />
      ))}
      {/* Red accent */}
      <rect x="60" y="165" width="160" height="4" fill="#9A0A0A" opacity="0.7" />
    </svg>
  );
}

function ConveyorSVG() {
  return (
    <svg viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-[260px]">
      {/* Glow */}
      <ellipse cx="150" cy="110" rx="120" ry="60" fill="#9A0A0A" opacity="0.07" />
      {/* Frame sides */}
      <rect x="30" y="80" width="240" height="16" rx="4" fill="#2a2a2a" stroke="#444" strokeWidth="1.5" />
      <rect x="30" y="110" width="240" height="16" rx="4" fill="#2a2a2a" stroke="#444" strokeWidth="1.5" />
      {/* Belt surface */}
      <rect x="36" y="84" width="228" height="8" rx="2" fill="#333" />
      {/* Belt ribs */}
      {[50, 80, 110, 140, 170, 200, 230].map((x, i) => (
        <rect key={i} x={x} y="84" width="4" height="8" rx="1" fill="#555" />
      ))}
      {/* Drive drum left */}
      <ellipse cx="38" cy="103" rx="16" ry="24" fill="#9A0A0A" stroke="#6E0404" strokeWidth="1.5" />
      {/* Drive drum right */}
      <ellipse cx="262" cy="103" rx="16" ry="24" fill="#9A0A0A" stroke="#6E0404" strokeWidth="1.5" />
      {/* Rollers */}
      {[80, 110, 140, 170, 200].map((x, i) => (
        <ellipse key={i} cx={x} cy="103" rx="4" ry="12" fill="#666" stroke="#888" strokeWidth="0.5" />
      ))}
      {/* Legs */}
      {[60, 130, 200].map((x, i) => (
        <g key={i}>
          <rect x={x - 4} y="124" width="8" height="50" rx="2" fill="#444" />
          <rect x={x - 14} y="170" width="28" height="6" rx="2" fill="#555" />
        </g>
      ))}
      {/* Red cross brace */}
      <line x1="56" y1="124" x2="134" y2="174" stroke="#9A0A0A" strokeWidth="3" strokeDasharray="4 2" opacity="0.7" />
      <line x1="134" y1="124" x2="56" y2="174" stroke="#9A0A0A" strokeWidth="3" strokeDasharray="4 2" opacity="0.7" />
    </svg>
  );
}

function StructuralSVG() {
  return (
    <svg viewBox="0 0 260 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-[300px]">
      {/* Glow */}
      <ellipse cx="130" cy="160" rx="90" ry="100" fill="#9A0A0A" opacity="0.07" />
      {/* Columns */}
      <rect x="40" y="60" width="18" height="200" rx="3" fill="#2a2a2a" stroke="#444" strokeWidth="1" />
      <rect x="202" y="60" width="18" height="200" rx="3" fill="#2a2a2a" stroke="#444" strokeWidth="1" />
      {/* Top beam */}
      <rect x="36" y="56" width="188" height="18" rx="3" fill="#3a3a3a" stroke="#555" strokeWidth="1" />
      {/* Mid beam */}
      <rect x="36" y="155" width="188" height="14" rx="3" fill="#9A0A0A" opacity="0.9" />
      {/* Bottom beam */}
      <rect x="36" y="254" width="188" height="18" rx="3" fill="#3a3a3a" stroke="#555" strokeWidth="1" />
      {/* Diagonal braces */}
      <line x1="58" y1="70" x2="202" y2="158" stroke="#9A0A0A" strokeWidth="5" strokeLinecap="round" opacity="0.8" />
      <line x1="202" y1="70" x2="58" y2="158" stroke="#9A0A0A" strokeWidth="5" strokeLinecap="round" opacity="0.8" />
      <line x1="58" y1="168" x2="202" y2="256" stroke="#6E0404" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
      <line x1="202" y1="168" x2="58" y2="256" stroke="#6E0404" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
      {/* Floor plate */}
      <rect x="28" y="268" width="204" height="12" rx="3" fill="#444" />
      {/* Column base plates */}
      <rect x="32" y="258" width="34" height="10" rx="2" fill="#555" />
      <rect x="194" y="258" width="34" height="10" rx="2" fill="#555" />
      {/* Bolt highlights */}
      {[42, 212].map((x, i) => [268, 274].map((y, j) => (
        <circle key={`${i}-${j}`} cx={x} cy={y} r="2.5" fill="#777" />
      )))}
    </svg>
  );
}

const visuals: Record<string, FC> = {
  "pressure-vessel": PressureVesselSVG,
  "storage-tank": StorageTankSVG,
  "conveyor": ConveyorSVG,
  "structural": StructuralSVG,
};

export function ProductShowcase3D() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNav = (dir: number) => {
    setActiveIndex((prev) => (prev + dir + products.length) % products.length);
  };

  const product = products[activeIndex];
  const Visual = visuals[product.visual];

  return (
    <section className="py-24 bg-[#0A0A0A] relative overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      {/* Red glow accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#9A0A0A]/5 blur-[120px] pointer-events-none" />

      <div className="container relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <p className="text-[#9A0A0A] font-heading font-bold uppercase tracking-[0.3em] text-sm mb-3">Product Range</p>
            <h2 className="text-4xl md:text-5xl font-heading font-bold uppercase tracking-tight text-white">
              Engineering <span className="text-[#9A0A0A]">Products</span>
            </h2>
            <div className="h-1 w-20 bg-[#9A0A0A] mt-4" />
          </div>
          <p className="text-white/50 max-w-sm text-sm leading-relaxed">
            Precision-engineered industrial products built to international standards for the most demanding environments.
          </p>
        </div>

        {/* Main showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-2xl overflow-hidden border border-white/10">
          {/* Visual panel */}
          <div className="relative bg-[#111] h-[420px] lg:h-[560px] flex flex-col items-center justify-center overflow-hidden">
            {/* Background radial */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[380px] h-[380px] rounded-full border border-white/5" />
              <div className="absolute w-[260px] h-[260px] rounded-full border border-white/5" />
              <div className="absolute w-[140px] h-[140px] rounded-full border border-[#9A0A0A]/15" />
            </div>

            {/* Grid overlay */}
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
            />

            {/* Product counter */}
            <div className="absolute top-5 left-5 z-10 flex items-center gap-2">
              <span className="text-[#9A0A0A] font-heading font-bold text-2xl leading-none">
                {String(activeIndex + 1).padStart(2, "0")}
              </span>
              <span className="text-white/30 font-heading text-sm">/ {String(products.length).padStart(2, "0")}</span>
            </div>

            {/* Stat badge */}
            <div className="absolute top-5 right-5 z-10 bg-[#9A0A0A]/10 border border-[#9A0A0A]/30 rounded-lg px-3 py-2 text-right">
              <p className="text-[#9A0A0A] font-heading font-bold text-lg leading-none">{product.stat.value}</p>
              {product.stat.unit && <p className="text-white/40 text-xs mt-0.5">{product.stat.unit}</p>}
              <p className="text-white/30 text-[10px] mt-1 leading-tight max-w-[90px]">{product.stat.label}</p>
            </div>

            {/* SVG Illustration */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, scale: 0.88, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: -20 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 w-[60%] max-w-[280px] flex items-center justify-center"
              >
                <Visual />
              </motion.div>
            </AnimatePresence>

            {/* Nav arrows */}
            <button
              onClick={() => handleNav(-1)}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/10 border border-white/10 flex items-center justify-center transition-all hover:bg-[#9A0A0A]/80"
            >
              <ChevronLeft className="w-4 h-4 text-white" />
            </button>
            <button
              onClick={() => handleNav(1)}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/10 border border-white/10 flex items-center justify-center transition-all hover:bg-[#9A0A0A]/80"
            >
              <ChevronRight className="w-4 h-4 text-white" />
            </button>

            {/* Product name label bottom */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10">
              <p className="text-white/20 text-xs uppercase tracking-[0.25em] font-heading font-bold">{product.name}</p>
            </div>
          </div>

          {/* Product info panel */}
          <div className="bg-[#141414] p-8 lg:p-12 flex flex-col justify-between border-l border-white/10">
            <div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                >
                  <p className="text-[#9A0A0A]/80 text-xs font-heading font-bold uppercase tracking-[0.25em] mb-3">{product.subtitle}</p>
                  <h3 className="text-3xl lg:text-4xl font-heading font-bold uppercase tracking-tight text-white mb-5">{product.name}</h3>
                  <div className="h-px w-full bg-white/10 mb-6" />
                  <p className="text-white/60 text-sm leading-relaxed mb-8">{product.description}</p>

                  {/* Specs */}
                  <div className="space-y-3 mb-10">
                    <p className="text-white/30 text-xs font-bold uppercase tracking-[0.2em] mb-4">Key Specifications</p>
                    {product.specs.map((spec, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#9A0A0A] shrink-0" />
                        <span className="text-white/70 text-sm font-medium">{spec}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom section */}
            <div className="space-y-6">
              {/* Dot navigation */}
              <div className="flex items-center gap-2">
                {products.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`transition-all duration-300 rounded-full ${i === activeIndex ? "w-6 h-2 bg-[#9A0A0A]" : "w-2 h-2 bg-white/20 hover:bg-white/40"}`}
                  />
                ))}
              </div>

              <Link
                to={product.link}
                className="inline-flex items-center gap-2 bg-[#9A0A0A] text-white font-heading font-bold uppercase tracking-[0.15em] text-sm px-6 py-3 transition-all hover:bg-[#6e0404]"
              >
                View Product Details
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
