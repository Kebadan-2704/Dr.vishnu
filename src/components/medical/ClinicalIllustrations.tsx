import React from 'react';

export type ExpertiseIllustrationSlug =
  | 'root-canal-treatment'
  | 'conservative-dentistry'
  | 'dental-implants'
  | 'restorative-dentistry'
  | 'digital-dentistry';

interface IllustrationProps {
  readonly slug: ExpertiseIllustrationSlug;
  readonly className?: string;
}

/**
 * Technical clinical line diagrams using restrained architectural linework
 * in Surgical Teal and Champagne Bronze — designed for immediate comprehension
 * without glossy stock graphics.
 */
export function ExpertiseIllustration({
  slug,
  className = 'w-full h-auto',
}: IllustrationProps) {
  switch (slug) {
    case 'root-canal-treatment':
      return (
        <svg
          viewBox="0 0 360 240"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          {/* Architectural coordinate grid */}
          <line x1="24" y1="20" x2="24" y2="220" stroke="#123D3A" strokeOpacity="0.14" />
          <line x1="336" y1="20" x2="336" y2="220" stroke="#123D3A" strokeOpacity="0.14" />
          <line x1="16" y1="120" x2="344" y2="120" stroke="#123D3A" strokeOpacity="0.12" strokeDasharray="3 4" />
          <circle cx="180" cy="110" r="88" stroke="#B49A70" strokeOpacity="0.35" strokeWidth="1" />

          {/* Molar crown & bifurcated roots outer contour */}
          <path
            d="M126 78C124 52 145 42 166 47C175 49 185 49 194 47C215 42 236 52 234 78C232 98 223 114 220 135C216 164 212 195 198 202C189 205 186 184 182 152C180 136 180 136 178 152C174 184 171 205 162 202C148 195 144 164 140 135C137 114 128 98 126 78Z"
            stroke="#123D3A"
            strokeWidth="2"
            fill="#FFFFFF"
          />

          {/* Dentin internal boundary */}
          <path
            d="M138 78C137 62 152 54 167 57C175 59 185 59 193 57C208 54 223 62 222 78C220 96 213 110 210 132C207 156 203 185 196 190C190 185 188 156 183 130C181 124 179 124 177 130C172 156 170 185 164 190C157 185 153 156 150 132C147 110 140 96 138 78Z"
            stroke="#123D3A"
            strokeOpacity="0.45"
            strokeWidth="1.25"
            fill="#F5F3ED"
          />

          {/* Pulp chamber & canal seal lines */}
          <path
            d="M158 84C160 74 200 74 202 84C202 97 192 104 191 116C191 138 196 172 197 188M169 116C169 138 164 172 163 188"
            stroke="#B49A70"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M160 85C165 78 195 78 200 85C198 98 189 104 180 104C171 104 162 98 160 85Z"
            fill="#B49A70"
            fillOpacity="0.22"
            stroke="#B49A70"
            strokeWidth="1.5"
          />

          {/* Precision callout ticks */}
          <line x1="234" y1="68" x2="296" y2="68" stroke="#123D3A" strokeWidth="1" />
          <circle cx="234" cy="68" r="2.5" fill="#123D3A" />
          <text x="302" y="71" fill="#123D3A" fontSize="10" fontFamily="sans-serif">
            Enamel
          </text>

          <line x1="194" y1="148" x2="296" y2="148" stroke="#B49A70" strokeWidth="1" />
          <circle cx="194" cy="148" r="2.5" fill="#B49A70" />
          <text x="302" y="151" fill="#6B5836" fontSize="10" fontFamily="sans-serif">
            Canal
          </text>
        </svg>
      );

    case 'conservative-dentistry':
      return (
        <svg viewBox="0 0 360 220" fill="none" aria-hidden="true" className={className}>
          <rect x="24" y="20" width="312" height="180" stroke="#123D3A" strokeOpacity="0.12" />
          {/* Natural tooth silhouette */}
          <path
            d="M126 84C125 56 146 44 170 48C176 50 184 50 190 48C214 44 235 56 234 84C232 108 220 128 214 176C212 186 196 186 192 162C187 136 173 136 168 162C164 186 148 186 146 176C140 128 128 108 126 84Z"
            fill="#FFFFFF"
            stroke="#123D3A"
            strokeWidth="1.75"
          />
          {/* Highlighted conservative adhesive restoration zone */}
          <path
            d="M150 53C161 48 175 50 180 54C187 50 198 49 208 53L201 76C188 80 172 80 159 76L150 53Z"
            fill="#C9D8D3"
            fillOpacity="0.7"
            stroke="#123D3A"
            strokeWidth="1.5"
          />
          <line x1="204" y1="62" x2="288" y2="62" stroke="#123D3A" strokeWidth="1" />
          <circle cx="204" cy="62" r="2.5" fill="#123D3A" />
          <text x="294" y="65" fill="#123D3A" fontSize="10" fontFamily="sans-serif">
            Bonded zone
          </text>
          <path d="M90 120H270" stroke="#B49A70" strokeOpacity="0.4" strokeDasharray="4 4" />
        </svg>
      );

    case 'dental-implants':
      return (
        <svg viewBox="0 0 360 220" fill="none" aria-hidden="true" className={className}>
          <line x1="180" y1="16" x2="180" y2="204" stroke="#B49A70" strokeOpacity="0.45" strokeDasharray="3 3" />
          {/* Crown */}
          <path
            d="M152 44C152 34 208 34 208 44L202 82C194 87 166 87 158 82L152 44Z"
            fill="#FFFFFF"
            stroke="#123D3A"
            strokeWidth="1.75"
          />
          {/* Abutment */}
          <path
            d="M167 90H193L189 112H171L167 90Z"
            fill="#C9D8D3"
            stroke="#123D3A"
            strokeWidth="1.5"
          />
          {/* Threaded Fixture */}
          <rect
            x="169"
            y="120"
            width="22"
            height="68"
            rx="4"
            fill="#F5F3ED"
            stroke="#123D3A"
            strokeWidth="1.75"
          />
          <path
            d="M169 130H191M169 140H191M169 150H191M169 160H191M169 170H191"
            stroke="#B49A70"
            strokeWidth="1.5"
          />
          <line x1="208" y1="60" x2="270" y2="60" stroke="#123D3A" strokeWidth="1" />
          <text x="276" y="63" fill="#123D3A" fontSize="10" fontFamily="sans-serif">
            Crown
          </text>
          <line x1="193" y1="101" x2="270" y2="101" stroke="#123D3A" strokeWidth="1" />
          <text x="276" y="104" fill="#123D3A" fontSize="10" fontFamily="sans-serif">
            Abutment
          </text>
          <line x1="191" y1="152" x2="270" y2="152" stroke="#B49A70" strokeWidth="1" />
          <text x="276" y="155" fill="#6B5836" fontSize="10" fontFamily="sans-serif">
            Fixture
          </text>
        </svg>
      );

    case 'restorative-dentistry':
      return (
        <svg viewBox="0 0 360 220" fill="none" aria-hidden="true" className={className}>
          {/* Occlusal arc alignment */}
          <path
            d="M52 135C110 155 250 155 308 135"
            stroke="#B49A70"
            strokeWidth="1.25"
            strokeDasharray="4 4"
          />
          {/* Neighboring teeth + precision crown cap */}
          <rect x="86" y="78" width="44" height="54" rx="10" fill="#FFFFFF" stroke="#123D3A" strokeOpacity="0.45" strokeWidth="1.25" />
          <rect x="152" y="66" width="56" height="66" rx="12" fill="#C9D8D3" fillOpacity="0.55" stroke="#123D3A" strokeWidth="2" />
          <rect x="230" y="78" width="44" height="54" rx="10" fill="#FFFFFF" stroke="#123D3A" strokeOpacity="0.45" strokeWidth="1.25" />
          {/* Contact plane lines */}
          <line x1="152" y1="42" x2="208" y2="42" stroke="#123D3A" strokeWidth="1" />
          <text x="148" y="34" fill="#123D3A" fontSize="10" fontFamily="sans-serif">
            Balanced occlusion
          </text>
        </svg>
      );

    case 'digital-dentistry':
      return (
        <svg viewBox="0 0 360 220" fill="none" aria-hidden="true" className={className}>
          {/* 3-Plane scan axis */}
          <rect x="78" y="36" width="204" height="148" stroke="#123D3A" strokeOpacity="0.2" />
          <ellipse cx="180" cy="110" rx="74" ry="48" stroke="#123D3A" strokeWidth="1.5" strokeDasharray="3 3" />
          {/* Digital wireframe vertices */}
          <polygon
            points="180,62 232,84 246,116 218,150 142,150 114,116 128,84"
            stroke="#123D3A"
            strokeWidth="1.5"
            fill="#C9D8D3"
            fillOpacity="0.25"
          />
          <line x1="180" y1="62" x2="180" y2="150" stroke="#B49A70" strokeWidth="1.25" />
          <line x1="114" y1="116" x2="246" y2="116" stroke="#B49A70" strokeWidth="1.25" />
          <circle cx="180" cy="116" r="4" fill="#B49A70" />
          <text x="92" y="202" fill="#123D3A" fontSize="10" fontFamily="sans-serif">
            CBCT · Intraoral Mesh · Guided Alignment
          </text>
        </svg>
      );
  }
}
