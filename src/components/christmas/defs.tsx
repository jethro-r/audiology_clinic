import { ARTWORK } from "./artwork";

/**
 * The Christmas artwork: inline SVG in the site's palette, so there is nothing
 * to license, download or optimise. The pieces in `./decorations.tsx` place it
 * with `<use href="#xm-…">`, so an ornament used several times is shipped once.
 *
 * The homepage mounts it — the only page that is dressed — so no other page and
 * no browser bundle carries it. None of it is content: every instance is
 * rendered `aria-hidden`.
 */
export default function ChristmasDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <defs>
        {/* Fir sprigs, leaves and berries, drawn hugging a top-right corner. */}
        <symbol id="xm-garland" viewBox={ARTWORK.garland}>
          <g transform="translate(-17 21)">
            <g fill="none" strokeLinecap="round">
              <path d="M300 24Q196 2 24 40M304 30Q322 124 268 246M296 38Q250 68 178 136" stroke="#1b4231" strokeWidth="2.6" />
              <path d="M293 24Q288 31 287 40M294 22Q288 0 291 -18M288 21Q284 13 283 5M281 22Q271 32 267 44M275 21Q267 37 265 53M275 19Q272 12 273 6M268 20Q260 27 257 35M255 16Q250 10 249 4M248 18Q242 25 239 32M227 17Q222 23 220 30M220 15Q215 8 213 1M212 15Q206 9 204 2M205 17Q196 27 192 38M189 18Q181 27 179 38M189 15Q185 10 183 5M182 18Q173 27 170 38M174 18Q169 24 168 30M174 16Q169 12 167 6M166 19Q158 32 158 45M157 17Q153 13 151 7M141 21Q133 30 130 40M132 22Q126 30 124 39M123 21Q119 18 116 13M115 25Q109 35 108 45M115 22Q110 19 108 15M106 24Q102 21 99 17M97 27Q91 35 90 44M97 25Q90 20 87 13M79 30Q76 33 76 37M69 32Q63 38 59 45M60 32Q53 28 49 23M50 36Q48 39 47 44M40 35Q38 34 36 33M306 35Q314 37 321 35M304 36Q290 46 276 50M307 41Q316 45 324 43M305 42Q290 57 273 64M306 48Q297 53 288 53M308 53Q315 57 323 56M309 65Q318 68 325 67M307 78Q293 86 279 84M307 84Q302 88 296 90M309 96Q321 105 333 107M309 103Q314 107 321 108M306 103Q301 108 294 110M307 116Q319 125 333 128M303 129Q298 131 294 131M304 136Q311 145 321 149M302 135Q289 141 277 139M302 149Q309 158 318 162M300 156Q307 165 317 169M293 176Q283 179 275 178M293 184Q294 188 297 190M288 190Q284 192 279 192M286 197Q282 201 278 201M286 205Q287 208 289 211M283 212Q284 222 289 229M275 226Q272 228 269 228M271 242Q273 248 277 252M289 44Q290 61 297 74M284 48Q285 63 294 73M282 46Q269 38 261 28M273 56Q272 62 274 67M272 54Q257 47 249 34M262 64Q262 72 266 78M256 69Q257 75 261 80M254 67Q249 66 246 63M248 72Q237 67 230 59M244 79Q243 93 249 105M242 77Q232 77 225 73M231 90Q231 101 236 110M216 100Q207 98 201 94M211 107Q210 111 211 115M209 106Q204 105 201 103M204 114Q204 119 206 122M202 112Q194 112 187 109M180 132Q172 132 165 128" stroke="#27573f" strokeWidth="2.5" />
              <path d="M287 23Q277 37 277 52M281 20Q271 6 270 -10M269 18Q260 1 258 -15M262 17Q253 0 251 -16M255 19Q244 31 243 46M248 16Q241 3 241 -10M241 18Q233 29 233 42M241 16Q234 1 233 -13M234 17Q222 28 218 42M227 15Q214 3 209 -13M220 17Q210 29 207 42M212 17Q204 28 202 39M205 15Q192 4 188 -12M197 17Q188 30 188 43M182 16Q174 7 172 -2M165 17Q156 7 154 -6M157 20Q147 28 144 39M149 20Q139 30 137 43M141 19Q134 11 131 1M132 20Q125 14 122 7M124 23Q115 33 112 44M88 29Q82 37 82 46M88 26Q79 22 75 16M78 28Q70 22 67 14M69 30Q62 24 59 16M60 34Q56 40 56 46M50 33Q44 29 41 24M41 38Q36 44 35 50M31 40Q27 46 25 53M31 37Q24 35 20 30M308 47Q322 57 338 59M306 53Q291 68 273 71M309 59Q323 66 336 67M307 59Q288 68 271 68M307 65Q290 74 274 73M310 71Q324 79 338 78M307 72Q292 82 275 83M310 78Q325 85 340 87M310 84Q326 91 341 91M309 90Q321 97 333 97M307 90Q298 100 286 104M307 96Q295 106 282 108M308 109Q317 121 330 127M306 109Q292 115 279 114M305 116Q292 122 279 124M306 122Q319 132 333 135M304 122Q295 131 284 134M303 142Q308 152 316 157M301 142Q291 148 280 149M298 155Q289 160 280 160M296 162Q285 171 273 173M297 170Q302 180 311 185M295 177Q298 185 304 191M291 183Q283 187 275 186M290 191Q296 200 303 206M288 198Q293 207 299 212M284 204Q276 210 267 212M281 211Q274 218 265 220M280 219Q283 228 288 233M278 219Q270 223 262 224M277 227Q278 235 283 241M274 234Q275 241 278 245M272 233Q266 237 261 238M294 41Q297 56 305 66M293 39Q279 33 270 23M288 42Q272 39 261 30M278 52Q279 68 289 80M267 60Q266 75 272 86M250 74Q249 88 254 99M237 84Q238 96 243 105M236 82Q225 82 217 77M229 88Q217 89 206 85M224 95Q225 107 231 116M223 94Q213 93 205 89M218 101Q215 111 217 119M196 120Q195 130 199 139M195 119Q186 120 178 117M188 125Q179 128 172 126M182 134Q179 140 180 146" stroke="#41886a" strokeWidth="2.6" />
              <path d="M262 19Q250 29 246 42M234 15Q225 5 222 -6M197 15Q187 5 183 -8M149 18Q141 12 138 4M106 26Q100 33 97 40M305 129Q317 140 332 142M300 149Q289 158 278 161M298 163Q306 174 318 179M295 169Q284 176 274 178M269 241Q263 244 257 244M277 50Q262 47 253 38M266 58Q253 53 245 41M260 63Q245 60 235 52M189 127Q189 136 193 143" stroke="#8cc4a6" strokeWidth="2.4" />
            </g>
            <FirLeaf at="translate(292 46) rotate(152)" />
            <FirLeaf at="translate(286 52) rotate(198)" size={1.133} />
            <FirLeaf at="translate(282 42) rotate(122)" size={0.867} />
            <FirLeaf at="translate(298 62) rotate(236)" size={0.967} />
            <Berry x={262} y={60} r={6.4} />
            <Berry x={274} y={68} r={5.7} />
            <Berry x={267} y={77} r={5.1} />
            <Berry x={238} y={24} r={4.6} />
            <Berry x={246} y={32} r={3.9} />
            <Berry x={290} y={124} r={4.5} />
            <Berry x={297} y={133} r={3.8} />
            <circle cx="214" cy="18" r="2.6" fill="#d8bd88" />
            <circle cx="256" cy="96" r="2.4" fill="#d8bd88" />
            <circle cx="310" cy="96" r="2.6" fill="#d8bd88" />
            <circle cx="152" cy="40" r="2.2" fill="#d8bd88" />
          </g>
        </symbol>

        <symbol id="xm-holly" viewBox={ARTWORK.holly}>
          <g transform="translate(64 64)">
            <HollyLeaf at="translate(2 -7) rotate(-50)" />
            <HollyLeaf at="translate(-2 -7) rotate(50) scale(-1 1)" />
            <Berry x={-9.5} y={-2} r={6.6} />
            <Berry x={9.5} y={-2} r={6.6} />
            <Berry x={0} y={7.5} r={6.9} />
          </g>
        </symbol>

        {/* Gold and silver: the colour comes from the instance's `currentColor`. */}
        <symbol id="xm-sparkle" viewBox={ARTWORK.sparkle}>
          <path d="M12 0C12.9 6.6 17.4 11.1 24 12C17.4 12.9 12.9 17.4 12 24C11.1 17.4 6.6 12.9 0 12C6.6 11.1 11.1 6.6 12 0Z" fill="currentColor" />
        </symbol>
        <symbol id="xm-snowflake" viewBox={ARTWORK.snowflake}>
          <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            <path id="xm-snowflake-spoke" d="M12 12V2.6M8.7 5.9L12 9.2L15.3 5.9" />
            {[180, 60, -60, 120, -120].map((angle) => (
              <use key={angle} href="#xm-snowflake-spoke" transform={`rotate(${angle} 12 12)`} />
            ))}
          </g>
        </symbol>

        {/* Ornaments on strings, hanging from the top edge of a band. */}
        <symbol id="xm-baubles" viewBox={ARTWORK.baubles}>
          <path
            d="M34 0v100.8M31.6 104c0-3.6 4.8-3.6 4.8 0M30 110.5v-4.2h8v4.2M21 123.5a13 13 0 1 0 26 0a13 13 0 1 0 -26 0M28.4 117.1a9 9 0 0 0 -3 3.6M106 0v34.8M103.6 38c0-3.6 4.8-3.6 4.8 0M102 44.5v-4.2h8v4.2M106 45L110.23 54.18L120.27 55.36L112.85 62.22L114.82 72.14L106 67.2L97.18 72.14L99.15 62.22L91.73 55.36L101.77 54.18ZM180 0v78.8M177.6 82c0-3.6 4.8-3.6 4.8 0M176 88.5v-4.2h8v4.2M180 88C189 96 193 103 193 108a13 13 0 0 1 -26 0C167 103 171 96 180 88ZM170 102L190 109M169 108L191 101M173.5 95L186.5 100M258 0v140.8M255.6 144c0-3.6 4.8-3.6 4.8 0M254 150.5v-4.2h8v4.2M247 161.5a11 11 0 1 0 22 0a11 11 0 1 0 -22 0M252.4 155.1a9 9 0 0 0 -3 3.6M334 0v52.8M331.6 56c0-3.6 4.8-3.6 4.8 0M330 62.5v-4.2h8v4.2M334 63L337.39 70.34L345.41 71.29L339.48 76.78L341.05 84.71L334 80.76L326.95 84.71L328.52 76.78L322.59 71.29L330.61 70.34ZM408 0v94.8M405.6 98c0-3.6 4.8-3.6 4.8 0M404 104.5v-4.2h8v4.2M408 104C417 112 421 119 421 124a13 13 0 0 1 -26 0C395 119 399 112 408 104ZM398 118L418 125M397 124L419 117M401.5 111L414.5 116"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </symbol>

        <symbol id="xm-hat" viewBox={ARTWORK.hat}>
          <g transform="translate(1.5 1.5)">
            <path d="M4 18C5 10 9 4 16 2C22 .5 27 2 30.5 6.5C25.5 7 24 11.5 28 18Z" fill="#d14556" />
            <path d="M30.5 6.5C25.5 7 24 11.5 28 18L19 18C21.5 12.5 25.5 8.5 30.5 6.5Z" fill="#b12c40" />
            <path d="M1.5 21a3.5 3.5 0 0 1 3.5-3.5h22a3.5 3.5 0 0 1 0 7H5a3.5 3.5 0 0 1-3.5-3.5Z" fill="#fff" stroke="#cbd5e1" strokeWidth=".7" />
            <circle cx="31.5" cy="7.5" r="4.3" fill="#fff" stroke="#cbd5e1" strokeWidth=".7" />
          </g>
        </symbol>

        <pattern id="xm-snow" width="280" height="200" patternUnits="userSpaceOnUse">
          <circle cx="119.17" cy="8.44" r="1.5" fill="#fff" fillOpacity="0.34" />
          <circle cx="32.41" cy="165.22" r="1.68" fill="#fff" fillOpacity="0.43" />
          <circle cx="15.67" cy="36.15" r="1.71" fill="#fff" fillOpacity="0.37" />
          <circle cx="138.86" cy="137.87" r="1.22" fill="#fff" fillOpacity="0.2" />
          <circle cx="141.84" cy="195.31" r="0.86" fill="#fff" fillOpacity="0.27" />
          <circle cx="69.85" cy="27.22" r="1.01" fill="#fff" fillOpacity="0.25" />
          <circle cx="72.54" cy="119.6" r="1.08" fill="#fff" fillOpacity="0.41" />
          <circle cx="228.5" cy="63.53" r="1.18" fill="#fff" fillOpacity="0.27" />
          <circle cx="182.12" cy="169.49" r="1.21" fill="#fff" fillOpacity="0.3" />
          <circle cx="158.74" cy="59.53" r="1.56" fill="#fff" fillOpacity="0.3" />
          <circle cx="115.01" cy="67.64" r="1.27" fill="#fff" fillOpacity="0.38" />
          <circle cx="262.1" cy="144.01" r="0.82" fill="#fff" fillOpacity="0.36" />
          <circle cx="20.82" cy="79.07" r="1.74" fill="#fff" fillOpacity="0.34" />
          <circle cx="85.35" cy="186.5" r="0.98" fill="#fff" fillOpacity="0.21" />
          <circle cx="209.12" cy="132.58" r="1.79" fill="#fff" fillOpacity="0.22" />
        </pattern>
      </defs>
    </svg>
  );
}

const LEAF_SIDE = "C11.88 -13.2 12.5 -37.2 0 -60";

/** A leaf of the garland: 60 units long, growing up from the origin, then placed and scaled. */
function FirLeaf({ at, size = 1 }: { at: string; size?: number }) {
  return (
    <g transform={`${at} scale(${size})`}>
      <path d={`M0 0${LEAF_SIDE}C-12.5 -37.2 -11.87 -13.2 0 0Z`} fill="#2c6650" />
      <path d={`M0 0${LEAF_SIDE}L0 0Z`} fill="#4a9070" />
      <path d="M0 -5L0 -52.8" fill="none" stroke="#a5d5bb" strokeWidth="1.2" strokeLinecap="round" strokeOpacity=".65" />
    </g>
  );
}

/** A berry `r` units in radius: its shadow, the berry, and a highlight. */
function Berry({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="#9f2b3b" />
      <circle cx={-0.7} cy={-0.9} r={r * 0.84} fill="#d14556" />
      <circle cx={-r * 0.34} cy={-r * 0.42} r={r * 0.22} fill="#f7aeb8" />
    </g>
  );
}

/** One holly leaf (base at the origin, tip 52 units up) with a lighter half and veins. */
function HollyLeaf({ at }: { at: string }) {
  return (
    <g transform={at}>
      <path d="M0 0C6 .8 12.9 -4.5 14.5 -8C12.9 -11.5 7.5 -11 7.5 -14.5C7.5 -18 15.6 -18.3 18 -21.5C15.9 -24.3 8 -24.5 8 -28C8 -31.5 13.7 -32 15.5 -35C13.7 -38 4.5 -39 4.5 -42.5C4.5 -46 0 -48.5 0 -52C0 -48.5 -4.5 -46 -4.5 -42.5C-4.5 -39 -13.7 -38 -15.5 -35C-13.7 -32 -8 -31.5 -8 -28C-8 -24.5 -15.9 -24.3 -18 -21.5C-15.6 -18.3 -7.5 -18 -7.5 -14.5C-7.5 -11 -12.9 -11.5 -14.5 -8C-12.9 -4.5 -6 .8 0 0Z" fill="#1f4d39" />
      <path d="M0 0C6 .8 12.9 -4.5 14.5 -8C12.9 -11.5 7.5 -11 7.5 -14.5C7.5 -18 15.6 -18.3 18 -21.5C15.9 -24.3 8 -24.5 8 -28C8 -31.5 13.7 -32 15.5 -35C13.7 -38 4.5 -39 4.5 -42.5C4.5 -46 0 -48.5 0 -52L0 0Z" fill="#31705a" />
      <path
        d="M0 -3L0 -47M0 -12L10.5 -19M0 -12L-10.5 -19M0 -25L9.5 -32M0 -25L-9.5 -32M0 -37L5 -41M0 -37L-5 -41M0 -4L7.5 -6.5M0 -4L-7.5 -6.5"
        fill="none"
        stroke="#86bd9f"
        strokeWidth=".9"
        strokeLinecap="round"
        strokeOpacity=".6"
      />
    </g>
  );
}
