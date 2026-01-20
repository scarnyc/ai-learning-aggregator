/**
 * Generate algorithmic art images for content cards
 * Creates 10 unique AI-themed generative art images using SVG + Sharp
 */

import sharp from 'sharp';
import { mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = join(__dirname, '../public/images/generated');

// Ensure output directory exists
mkdirSync(OUTPUT_DIR, { recursive: true });

// Seeded random number generator for reproducibility
class SeededRandom {
  constructor(seed) {
    this.seed = seed;
  }

  random() {
    const x = Math.sin(this.seed++) * 10000;
    return x - Math.floor(x);
  }

  range(min, max) {
    return min + this.random() * (max - min);
  }

  int(min, max) {
    return Math.floor(this.range(min, max));
  }

  pick(arr) {
    return arr[this.int(0, arr.length)];
  }
}

// Color palettes for different themes
const PALETTES = {
  neural: ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe'],
  constitutional: ['#43cea2', '#185a9d', '#00d2d3', '#54a0ff', '#5f27cd'],
  react: ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#1dd1a1'],
  scaling: ['#58d68d', '#5dade2', '#f7dc6f', '#eb984e', '#af7ac5'],
  rag: ['#6c5ce7', '#a29bfe', '#fd79a8', '#e84393', '#00b894'],
  llm: ['#0984e3', '#74b9ff', '#00cec9', '#81ecec', '#55efc4'],
  prompt: ['#fdcb6e', '#f39c12', '#e74c3c', '#9b59b6', '#3498db'],
  cost: ['#27ae60', '#2ecc71', '#1abc9c', '#16a085', '#f1c40f'],
  opensource: ['#e74c3c', '#c0392b', '#d35400', '#e67e22', '#f39c12'],
};

// Generate neural network SVG
function generateNeuralNetwork(width, height, rng, palette) {
  const bgColor = '#0f0f23';
  const layers = [4, 6, 8, 6, 4];
  const layerSpacing = width / (layers.length + 1);
  let svg = `<rect width="${width}" height="${height}" fill="${bgColor}"/>`;

  // Create nodes for each layer
  const nodes = [];
  layers.forEach((nodeCount, layerIndex) => {
    const x = layerSpacing * (layerIndex + 1);
    const layerNodes = [];
    const nodeSpacing = height / (nodeCount + 1);

    for (let i = 0; i < nodeCount; i++) {
      const y = nodeSpacing * (i + 1);
      layerNodes.push({ x, y, radius: rng.range(12, 25) });
    }
    nodes.push(layerNodes);
  });

  // Draw connections
  for (let i = 0; i < nodes.length - 1; i++) {
    const currentLayer = nodes[i];
    const nextLayer = nodes[i + 1];

    currentLayer.forEach((node1) => {
      nextLayer.forEach((node2) => {
        const opacity = rng.range(0.15, 0.35);
        const color = rng.pick(palette);
        svg += `<line x1="${node1.x}" y1="${node1.y}" x2="${node2.x}" y2="${node2.y}"
                stroke="${color}" stroke-width="${rng.range(1, 2.5)}" opacity="${opacity}"/>`;
      });
    });
  }

  // Draw nodes with glow
  nodes.flat().forEach((node) => {
    const color = rng.pick(palette);
    const id = `glow-${rng.int(0, 99999)}`;
    svg += `
      <defs>
        <radialGradient id="${id}">
          <stop offset="0%" stop-color="${color}" stop-opacity="1"/>
          <stop offset="50%" stop-color="${color}" stop-opacity="0.5"/>
          <stop offset="100%" stop-color="${color}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <circle cx="${node.x}" cy="${node.y}" r="${node.radius * 2.5}" fill="url(#${id})"/>
      <circle cx="${node.x}" cy="${node.y}" r="${node.radius}" fill="${color}"/>`;
  });

  return `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
}

// Generate flow field visualization
function generateFlowField(width, height, rng, palette) {
  const bgColor = '#1a1a2e';
  let svg = `<rect width="${width}" height="${height}" fill="${bgColor}"/>`;

  const curveCount = 200;
  for (let i = 0; i < curveCount; i++) {
    const color = rng.pick(palette);
    const opacity = rng.range(0.3, 0.7);
    const strokeWidth = rng.range(1, 4);

    let x = rng.range(0, width);
    let y = rng.range(0, height);
    let path = `M ${x} ${y}`;

    for (let j = 0; j < 15; j++) {
      const angle = Math.sin(x * 0.01 + rng.seed * 0.01) * Math.cos(y * 0.01 + rng.seed * 0.02) * Math.PI * 2;
      x += Math.cos(angle) * rng.range(30, 80);
      y += Math.sin(angle) * rng.range(30, 80);
      path += ` Q ${x + rng.range(-20, 20)} ${y + rng.range(-20, 20)} ${x} ${y}`;
    }

    svg += `<path d="${path}" stroke="${color}" stroke-width="${strokeWidth}"
            fill="none" opacity="${opacity}" stroke-linecap="round"/>`;
  }

  return `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
}

// Generate attention pattern
function generateAttentionPattern(width, height, rng, palette) {
  const bgColor = '#16213e';
  let svg = `<rect width="${width}" height="${height}" fill="${bgColor}"/>`;

  const gridSize = 12;
  const cellWidth = width / gridSize;
  const cellHeight = height / gridSize;
  const padding = 6;

  for (let i = 0; i < gridSize; i++) {
    for (let j = 0; j < gridSize; j++) {
      const opacity = rng.range(0.2, 0.9);
      const color = rng.pick(palette);
      const x = j * cellWidth + padding;
      const y = i * cellHeight + padding;
      const w = cellWidth - padding * 2;
      const h = cellHeight - padding * 2;

      svg += `<rect x="${x}" y="${y}" width="${w}" height="${h}"
              fill="${color}" opacity="${opacity}" rx="4"/>`;

      // Diagonal emphasis
      if (i === j) {
        svg += `<circle cx="${x + w/2}" cy="${y + h/2}" r="${Math.min(w, h) / 3}"
                fill="${palette[0]}" opacity="0.9"/>`;
      }
    }
  }

  return `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
}

// Generate scaling curves
function generateScalingCurves(width, height, rng, palette) {
  const bgColor = '#0d1117';
  let svg = `<rect width="${width}" height="${height}" fill="${bgColor}"/>`;

  // Grid lines
  for (let i = 0; i <= 10; i++) {
    const x = (width / 10) * i;
    const y = (height / 10) * i;
    svg += `<line x1="${x}" y1="0" x2="${x}" y2="${height}" stroke="#30363d" stroke-width="1"/>`;
    svg += `<line x1="0" y1="${y}" x2="${width}" y2="${y}" stroke="#30363d" stroke-width="1"/>`;
  }

  // Scaling curves
  for (let c = 0; c < 5; c++) {
    const color = palette[c % palette.length];
    const power = rng.range(0.4, 1.8);
    let path = '';

    for (let x = 0; x < width; x += 4) {
      const normalizedX = x / width;
      const y = height - (Math.pow(normalizedX, power) * height * 0.75 + height * 0.12);

      if (x === 0) path = `M ${x} ${y}`;
      else path += ` L ${x} ${y}`;
    }

    svg += `<path d="${path}" stroke="${color}" stroke-width="4" fill="none" opacity="0.8"/>`;
  }

  // Data points
  for (let i = 0; i < 30; i++) {
    const x = rng.range(60, width - 60);
    const y = rng.range(60, height - 60);
    const r = rng.range(6, 18);
    const color = rng.pick(palette);
    svg += `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" opacity="0.7"/>`;
  }

  return `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
}

// Generate RAG visualization
function generateRAGVisualization(width, height, rng, palette) {
  const bgColor = '#1e1e2e';
  let svg = `<rect width="${width}" height="${height}" fill="${bgColor}"/>`;

  // Document chunks on left
  const chunks = 6;
  const chunkHeight = (height - 120) / chunks;
  const relevantChunks = [1, 3, 4];

  for (let i = 0; i < chunks; i++) {
    const opacity = relevantChunks.includes(i) ? 0.9 : 0.4;
    const color = palette[i % palette.length];
    svg += `<rect x="80" y="${60 + i * chunkHeight}" width="280" height="${chunkHeight - 12}"
            fill="${color}" opacity="${opacity}" rx="8"/>`;
  }

  // Central query circle
  const cx = width / 2;
  const cy = height / 2;
  svg += `
    <defs>
      <radialGradient id="queryGlow">
        <stop offset="0%" stop-color="${palette[0]}" stop-opacity="1"/>
        <stop offset="70%" stop-color="${palette[0]}" stop-opacity="0.3"/>
        <stop offset="100%" stop-color="${palette[0]}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <circle cx="${cx}" cy="${cy}" r="120" fill="url(#queryGlow)"/>
    <circle cx="${cx}" cy="${cy}" r="70" fill="${palette[0]}"/>`;

  // Connections from relevant chunks
  relevantChunks.forEach((chunk) => {
    const y = 60 + chunk * chunkHeight + chunkHeight / 2;
    const color = palette[chunk % palette.length];
    svg += `<path d="M 360 ${y} Q ${width * 0.4} ${(y + cy) / 2} ${cx - 70} ${cy}"
            stroke="${color}" stroke-width="4" fill="none" opacity="0.7"/>`;
  });

  // Output box on right
  svg += `<rect x="${width - 360}" y="${cy - 100}" width="280" height="200"
          fill="${palette[4 % palette.length]}" rx="12"/>`;

  // Connection to output
  svg += `<path d="M ${cx + 70} ${cy} L ${width - 360} ${cy}"
          stroke="${palette[0]}" stroke-width="5"/>`;

  return `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
}

// Generate abstract AI pattern
function generateAbstractAI(width, height, rng, palette) {
  const bgColor = '#0a0a0f';
  let svg = `<rect width="${width}" height="${height}" fill="${bgColor}"/>`;

  const cx = width / 2;
  const cy = height / 2;
  const maxRadius = Math.min(width, height) / 2 - 50;

  // Concentric arcs
  for (let r = 40; r < maxRadius; r += rng.range(25, 50)) {
    const color = rng.pick(palette);
    const opacity = rng.range(0.3, 0.7);
    const startAngle = rng.range(0, Math.PI * 2);
    const sweep = rng.range(Math.PI / 2, Math.PI * 1.5);

    const x1 = cx + Math.cos(startAngle) * r;
    const y1 = cy + Math.sin(startAngle) * r;
    const x2 = cx + Math.cos(startAngle + sweep) * r;
    const y2 = cy + Math.sin(startAngle + sweep) * r;
    const largeArc = sweep > Math.PI ? 1 : 0;

    svg += `<path d="M ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2}"
            stroke="${color}" stroke-width="${rng.range(2, 5)}" fill="none" opacity="${opacity}"/>`;
  }

  // Radial lines
  for (let i = 0; i < 16; i++) {
    const angle = (Math.PI * 2 / 16) * i + rng.range(-0.1, 0.1);
    const length = rng.range(100, maxRadius);
    const color = rng.pick(palette);

    svg += `<line x1="${cx}" y1="${cy}"
            x2="${cx + Math.cos(angle) * length}" y2="${cy + Math.sin(angle) * length}"
            stroke="${color}" stroke-width="${rng.range(1, 3)}" opacity="0.4"/>`;
  }

  // Central glow
  svg += `
    <defs>
      <radialGradient id="centerGlow">
        <stop offset="0%" stop-color="${palette[0]}" stop-opacity="0.9"/>
        <stop offset="50%" stop-color="${palette[1]}" stop-opacity="0.4"/>
        <stop offset="100%" stop-color="${palette[0]}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <circle cx="${cx}" cy="${cy}" r="120" fill="url(#centerGlow)"/>`;

  return `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
}

// Image configurations
const IMAGES = [
  { name: 'paper-attention-moe', generator: generateNeuralNetwork, palette: PALETTES.neural, seed: 42 },
  { name: 'paper-constitutional-ai', generator: generateFlowField, palette: PALETTES.constitutional, seed: 123 },
  { name: 'paper-react-reasoning', generator: generateAttentionPattern, palette: PALETTES.react, seed: 456 },
  { name: 'paper-scaling-laws', generator: generateScalingCurves, palette: PALETTES.scaling, seed: 789 },
  { name: 'paper-rag-retrieval', generator: generateRAGVisualization, palette: PALETTES.rag, seed: 101 },
  { name: 'course-llm-engineering', generator: generateNeuralNetwork, palette: PALETTES.llm, seed: 202 },
  { name: 'tweet-prompt-engineering', generator: generateAbstractAI, palette: PALETTES.prompt, seed: 303 },
  { name: 'tweet-cost-optimization', generator: generateScalingCurves, palette: PALETTES.cost, seed: 404 },
  { name: 'tweet-open-source-llms', generator: generateFlowField, palette: PALETTES.opensource, seed: 505 },
  { name: 'tweet-rag-debugging', generator: generateRAGVisualization, palette: PALETTES.rag, seed: 606 },
];

// Generate all images
console.log('Generating algorithmic art images...\n');

for (const { name, generator, palette, seed } of IMAGES) {
  const width = 1920;
  const height = 1080;
  const rng = new SeededRandom(seed);

  const svg = generator(width, height, rng, palette);
  const outputPath = join(OUTPUT_DIR, `${name}.png`);

  await sharp(Buffer.from(svg))
    .png()
    .toFile(outputPath);

  console.log(`  Generated: ${name}.png`);
}

console.log('\nDone! Generated 10 images in public/images/generated/');
