import type { ReactNode } from 'react';
import type { ArtKey } from '../data/portfolio';

const frame = (children: ReactNode) => (
  <svg viewBox="0 0 320 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    {children}
  </svg>
);

const art: Record<ArtKey, ReactNode> = {
  geo: frame(
    <>
      <g className="a-line" opacity="0.55">
        <path d="M-10 118 Q60 92 120 108 T250 96 T340 112" />
        <path d="M-10 136 Q70 112 130 126 T260 116 T340 130" />
        <path d="M-10 100 Q50 74 118 90 T248 78 T340 94" strokeDasharray="3 6" />
      </g>
      <g className="a-grid">
        <line x1="40" y1="18" x2="40" y2="142" />
        <line x1="98" y1="18" x2="98" y2="142" />
        <line x1="156" y1="18" x2="156" y2="142" />
        <line x1="214" y1="18" x2="214" y2="142" />
        <line x1="272" y1="18" x2="272" y2="142" />
        <line x1="14" y1="46" x2="310" y2="46" />
        <line x1="14" y1="86" x2="310" y2="86" />
      </g>
      <rect className="a-fill" x="156" y="46" width="58" height="40" />
      <g className="a-accent">
        <circle cx="98" cy="86" r="2" />
        <circle cx="214" cy="86" r="2" />
        <circle cx="156" cy="46" r="2" />
        <circle cx="272" cy="86" r="2" />
      </g>
      <g className="a-label">
        <text x="16" y="22">CITYLENS // PAIRED</text>
        <text x="238" y="150">RGB / SAT</text>
      </g>
    </>
  ),

  bio: frame(
    <>
      <g className="a-line">
        <path d="M96 10 C150 46 42 74 96 110 C150 146 42 172 96 200" />
        <path d="M224 10 C170 46 278 74 224 110 C170 146 278 172 224 200" />
        <path d="M96 44 L224 68 M96 82 L224 100 M96 120 L224 132" strokeDasharray="4 6" opacity="0.7" />
      </g>
      <g className="a-accent">
        <rect x="24" y="60" width="26" height="4" />
        <rect x="24" y="74" width="40" height="4" />
        <rect x="24" y="88" width="18" height="4" />
        <rect x="270" y="60" width="26" height="4" />
        <rect x="270" y="74" width="16" height="4" />
        <rect x="270" y="88" width="34" height="4" />
      </g>
      <g className="a-label">
        <text x="16" y="22">RFAM // OVERLAP</text>
        <text x="232" y="150">ESM-2</text>
      </g>
    </>
  ),

  splat: frame(
    <>
      <g className="a-blob">
        <ellipse cx="120" cy="96" rx="46" ry="30" />
        <ellipse cx="196" cy="86" rx="40" ry="26" />
        <ellipse cx="160" cy="120" rx="54" ry="18" />
        <ellipse cx="86" cy="70" rx="26" ry="18" />
        <ellipse cx="238" cy="66" rx="30" ry="20" />
      </g>
      <g className="a-line" opacity="0.8">
        <path d="M96 108 L118 74 L196 70 L224 104 L160 128 Z" />
        <path d="M118 74 L160 92 L196 70 M160 92 L160 128" />
        <path d="M64 132 L256 132" strokeDasharray="4 8" />
      </g>
      <g className="a-accent">
        <circle cx="160" cy="92" r="2.4" />
        <circle cx="118" cy="74" r="1.6" />
        <circle cx="196" cy="70" r="1.6" />
      </g>
      <g className="a-label">
        <text x="16" y="22">3DGS // CABIN</text>
        <text x="240" y="150">SMPL-X</text>
      </g>
    </>
  ),

  othello: frame(
    <>
      <g className="a-grid">
        <rect x="112" y="22" width="96" height="96" />
        <path d="M136 22 v96 M160 22 v96 M184 22 v96 M112 46 h96 M112 70 h96 M112 94 h96" />
      </g>
      <g className="a-accent">
        <circle cx="136" cy="46" r="6" />
        <circle cx="184" cy="94" r="6" />
        <circle cx="160" cy="70" r="7" className="a-pulse" />
      </g>
      <g className="a-line" opacity="0.7">
        <path d="M160 70 L252 46 M160 70 L252 94 M252 46 L288 32 M252 46 L288 60" strokeDasharray="3 5" />
      </g>
      <g className="a-label">
        <text x="16" y="22">SEARCH DEPTH</text>
        <text x="16" y="150">SELF-PLAY</text>
      </g>
    </>
  ),

  retina: frame(
    <>
      <circle className="a-line" cx="160" cy="80" r="52" />
      <circle className="a-line" cx="160" cy="80" r="34" strokeDasharray="3 6" />
      <circle className="a-accent" cx="176" cy="66" r="12" opacity="0.25" />
      <g className="a-grid">
        <path d="M108 80 h104 M160 28 v104 M124 44 L196 116 M196 44 L124 116" />
      </g>
      <g className="a-accent">
        <rect x="166" y="56" width="22" height="22" fill="none" />
        <circle cx="160" cy="80" r="1.8" />
      </g>
      <g className="a-label">
        <text x="16" y="22">GRAD-CAM</text>
        <text x="250" y="150">94.13%</text>
      </g>
    </>
  ),

  vision: frame(
    <>
      <g className="a-line">
        <path d="M60 120 L128 44 L232 44 L268 120 Z" />
        <path d="M60 120 L268 120" strokeDasharray="4 6" />
        <path d="M128 44 L160 120 L232 44" strokeDasharray="3 7" opacity="0.7" />
      </g>
      <g className="a-accent">
        <rect x="146" y="66" width="34" height="44" fill="none" />
        <rect x="188" y="76" width="26" height="34" fill="none" opacity="0.6" />
        <rect x="104" y="88" width="28" height="22" fill="none" opacity="0.45" />
      </g>
      <g className="a-label">
        <text x="16" y="22">ASYNC FRAMES</text>
        <text x="242" y="150">OPENCV</text>
      </g>
    </>
  ),

  robot: frame(
    <>
      <g className="a-grid">
        <line x1="0" y1="128" x2="320" y2="128" />
        <line x1="0" y1="40" x2="320" y2="40" strokeDasharray="2 8" />
      </g>
      <path className="a-line" d="M40 132 Q92 78 150 108 T286 52" strokeDasharray="5 7" />
      <g className="a-accent">
        <rect x="138" y="82" width="30" height="24" fill="none" />
        <circle cx="146" cy="110" r="5" fill="none" />
        <circle cx="160" cy="110" r="5" fill="none" />
        <path d="M153 82 v-10 h6 v10" fill="none" />
        <circle cx="150" cy="94" r="1.6" />
      </g>
      <g className="a-accent" opacity="0.6">
        <circle cx="92" cy="100" r="2" />
        <circle cx="222" cy="78" r="2" />
        <circle cx="286" cy="52" r="2" />
      </g>
      <g className="a-label">
        <text x="16" y="22">BEHAVIOUR TREE</text>
        <text x="246" y="150">ZMQ</text>
      </g>
    </>
  ),

  query: frame(
    <>
      <g className="a-line">
        <line x1="0" y1="34" x2="320" y2="34" />
        <line x1="0" y1="58" x2="320" y2="58" />
        <line x1="0" y1="82" x2="320" y2="82" />
        <line x1="0" y1="106" x2="320" y2="106" />
        <line x1="0" y1="130" x2="320" y2="130" />
      </g>
      <g className="a-accent">
        <rect x="34" y="28" width="64" height="12" />
        <rect x="86" y="52" width="42" height="12" opacity="0.7" />
        <rect x="120" y="76" width="92" height="12" />
        <rect x="76" y="100" width="56" height="12" opacity="0.55" />
        <rect x="150" y="124" width="100" height="12" opacity="0.8" />
      </g>
      <g className="a-line" opacity="0.6">
        <path d="M98 34 L98 130 M212 76 L212 130" strokeDasharray="2 6" />
      </g>
      <g className="a-label">
        <text x="16" y="18">ALLEN ALGEBRA</text>
        <text x="248" y="152">SQLITE</text>
      </g>
    </>
  ),

  data: frame(
    <>
      <g className="a-grid">
        <rect x="30" y="26" width="120" height="70" />
        <path d="M30 52 h120 M30 78 h120 M70 26 v70 M110 26 v70" />
      </g>
      <g className="a-accent">
        <rect x="70" y="52" width="40" height="26" opacity="0.8" />
        <rect x="110" y="26" width="40" height="26" opacity="0.4" />
      </g>
      <g className="a-line">
        <path d="M180 122 L180 60 M206 122 L206 84 M232 122 L232 46 M258 122 L258 96 M284 122 L284 70" />
        <path d="M170 122 L294 122" />
      </g>
      <g className="a-label">
        <text x="16" y="18">ROLE-BASED</text>
        <text x="244" y="146">MYSQL</text>
      </g>
    </>
  ),

  nlp: frame(
    <>
      <g className="a-line">
        <path d="M22 40 h180 M22 58 h150 M22 76 h196 M22 94 h120" />
      </g>
      <g className="a-accent">
        <rect x="22" y="34" width="46" height="14" fill="none" />
        <rect x="84" y="70" width="62" height="14" fill="none" opacity="0.7" />
        <rect x="22" y="88" width="34" height="14" fill="none" opacity="0.5" />
      </g>
      <g className="a-line" opacity="0.65">
        <path d="M98 41 L226 41 M118 77 L248 77" strokeDasharray="3 6" />
        <path d="M226 41 L226 116 L272 116" />
      </g>
      <g className="a-accent">
        <circle cx="226" cy="41" r="2" />
        <rect x="232" y="106" width="16" height="16" fill="none" />
      </g>
      <g className="a-label">
        <text x="16" y="18">BENGALI // TOKENS</text>
        <text x="240" y="152">RoBERTa</text>
      </g>
    </>
  ),

  paper: frame(
    <>
      <g className="a-line">
        <rect x="104" y="24" width="112" height="112" />
        <path d="M120 48 h80 M120 64 h80 M120 80 h56 M120 96 h72" />
      </g>
      <g className="a-accent">
        <rect x="120" y="110" width="34" height="8" />
        <path d="M216 60 L268 44 M216 76 L268 76 M216 92 L268 108" strokeDasharray="2 5" fill="none" />
      </g>
      <g className="a-label">
        <text x="16" y="22">IEEE // 2024</text>
        <text x="256" y="150">DOI</text>
      </g>
    </>
  ),

  federated: frame(
    <>
      <g className="a-line" strokeDasharray="3 6">
        <circle cx="160" cy="84" r="46" />
        <path d="M160 84 L78 44 M160 84 L242 44 M160 84 L74 120 M160 84 L246 120 M160 84 L160 24" />
      </g>
      <circle className="a-fill" cx="160" cy="84" r="16" />
      <g className="a-accent">
        <rect x="70" y="36" width="16" height="16" fill="none" />
        <rect x="234" y="36" width="16" height="16" fill="none" />
        <rect x="66" y="112" width="16" height="16" fill="none" />
        <rect x="238" y="112" width="16" height="16" fill="none" />
        <circle cx="160" cy="24" r="5" fill="none" />
      </g>
      <g className="a-label">
        <text x="16" y="22">FEDERATED</text>
        <text x="244" y="150">PRIVATE</text>
      </g>
    </>
  ),
};

export default function EntryPreview({ artKey }: { artKey: ArtKey }) {
  return <>{art[artKey]}</>;
}
