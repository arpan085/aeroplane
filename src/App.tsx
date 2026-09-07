import { useState } from 'react'
import './App.css'
import './story.css'

type Part = { id: string; name: string; description: string; detail: string; fact: string }

const parts: Part[] = [
  { id: 'wing', name: 'Wing', description: 'Turns airstream into lift.', detail: 'A wing redirects air downward. The resulting change in momentum, plus the pressure field around the airfoil, produces a force perpendicular to the relative wind.', fact: 'A wing can lift even when it is upside down, if its angle of attack and shape create the right pressure field.' },
  { id: 'engine', name: 'Turbofan engine', description: 'Creates thrust by accelerating air backward.', detail: 'A fan and compressor raise the air pressure, fuel releases energy in the combustor, and the exhaust nozzle leaves the flow moving faster than it arrived.', fact: 'Most modern turbofan thrust comes from the large fan stream around the hot core.' },
  { id: 'tail', name: 'Tail surfaces', description: 'Keep the aircraft stable and steerable.', detail: 'The horizontal stabilizer and elevator control pitch. The vertical stabilizer and rudder control yaw, while the tail provides stability around the center of gravity.', fact: 'The tail is a control system and a stabilizing system at the same time.' },
  { id: 'fuselage', name: 'Fuselage', description: 'Carries people, cargo and structure.', detail: 'The fuselage transfers loads between the wings, tail and landing gear while maintaining a pressurized cabin in many aircraft.', fact: 'Cabin pressure pushes outward on every panel, so the fuselage behaves like a lightweight pressure vessel.' },
]

const phases = [
  { name: 'Parked', note: 'Systems wake up. Engines are quiet.', icon: '00:00' },
  { name: 'Taxi', note: 'Low speed, rolling on the ground.', icon: '01:15' },
  { name: 'Takeoff', note: 'Thrust wins. Lift builds quickly.', icon: '02:40' },
  { name: 'Climb', note: 'Potential energy rises with altitude.', icon: '06:20' },
  { name: 'Cruise', note: 'A balance of four forces.', icon: '28:00' },
  { name: 'Descent', note: 'Altitude trades back for speed and distance.', icon: '02:10' },
  { name: 'Landing', note: 'Drag increases; wheels meet runway.', icon: '04:45' },
]

const flightStory = [
  { label: 'AIR', title: 'Air is all around us.', text: 'The airplane moves through air, just like you move through water.', visual: 'air' },
  { label: 'WING', title: 'The wing pushes air down.', text: 'Air pushes back. That push points up. We call it lift.', visual: 'wing' },
  { label: 'ENGINE', title: 'The engine pushes air back.', text: 'The air pushes the airplane forward. We call it thrust.', visual: 'engine' },
  { label: 'FLIGHT', title: 'The pushes can balance.', text: 'Up beats down, forward beats back, and the airplane flies.', visual: 'flight' },
]

function Airplane({ selected, onSelect }: { selected: string; onSelect: (id: string) => void }) {
  const hit = (id: string) => ({ className: `plane-part ${selected === id ? 'is-selected' : ''}`, onClick: () => onSelect(id), role: 'button', tabIndex: 0, 'aria-label': `Explore ${parts.find((part) => part.id === id)?.name}` })
  return (
    <svg className="aircraft-svg" viewBox="0 0 900 430" aria-label="Original side and top view illustration of a passenger airplane" role="img">
      <defs>
        <linearGradient id="plane-body" x1="0" x2="1"><stop stopColor="#dbe5e4"/><stop offset=".55" stopColor="#f5fbf7"/><stop offset="1" stopColor="#8ea7aa"/></linearGradient>
        <linearGradient id="wing" x1="0" x2="1"><stop stopColor="#9bb5b5"/><stop offset="1" stopColor="#e8f0ec"/></linearGradient>
        <filter id="plane-shadow"><feDropShadow dx="0" dy="12" stdDeviation="10" floodColor="#071b29" floodOpacity=".3"/></filter>
      </defs>
      <g className="airflow-lines"><path d="M35 170 C200 150 280 165 430 155 S710 130 880 150"/><path d="M35 205 C200 190 300 204 480 194 S720 175 880 192"/><path d="M35 240 C210 225 310 244 485 230 S730 220 880 232"/></g>
      <g filter="url(#plane-shadow)" transform="translate(0 12)">
        <path {...hit('fuselage')} d="M112 190 C160 168 220 154 310 153 L751 153 C799 153 833 169 861 187 C834 207 799 216 751 216 L310 216 C220 216 160 209 112 190Z" fill="url(#plane-body)" stroke="#31515d" strokeWidth="2"/>
        <path {...hit('wing')} d="M385 158 L245 70 Q231 62 239 83 L301 166 L390 189 L527 189 L658 83 Q668 65 650 72 L501 157Z" fill="url(#wing)" stroke="#31515d" strokeWidth="2"/>
        <path {...hit('tail')} d="M680 158 L730 78 Q737 66 748 79 L760 158 L805 185 L761 192 L730 239 Q724 248 716 234 L682 211Z" fill="#b9ccca" stroke="#31515d" strokeWidth="2"/>
        <g {...hit('engine')} className={`engine plane-part ${selected === 'engine' ? 'is-selected' : ''}`}>
          <ellipse cx="435" cy="212" rx="42" ry="25" fill="#183745" stroke="#75c6bd" strokeWidth="3"/>
          <ellipse cx="435" cy="212" rx="25" ry="15" fill="#081e2a"/>
          <path d="M410 212h50" stroke="#e4aa59" strokeWidth="3" className="engine-pulse"/>
        </g>
        <path d="M815 176 Q847 186 860 187 Q847 199 815 204Z" fill="#f5fbf7" stroke="#31515d" strokeWidth="2"/>
        <g className="windows">{Array.from({ length: 13 }).map((_, i) => <circle key={i} cx={350 + i * 27} cy="177" r="4" />)}</g>
        <path d="M232 216 L275 300 Q280 309 290 305 L315 216Z" fill="#9bb5b5" opacity=".8"/>
        <path d="M202 216 L182 280" stroke="#31515d" strokeWidth="5"/><circle cx="178" cy="286" r="7" fill="#e4aa59"/>
      </g>
      <g className="plane-annotations"><text x="120" y="330">ORIGINAL AIRFRAME STUDY / A-01</text><text x="700" y="330">CLICK A COMPONENT</text></g>
    </svg>
  )
}

function App() {
  const [selectedPart, setSelectedPart] = useState('wing')
  const [level, setLevel] = useState<'simple' | 'deeper' | 'technical'>('simple')
  const [speed, setSpeed] = useState(180)
  const [angle, setAngle] = useState(6)
  const [engineMode, setEngineMode] = useState<'external' | 'cutaway'>('cutaway')
  const [phase, setPhase] = useState(2)
  const [control, setControl] = useState('neutral')
  const [passengers, setPassengers] = useState(82)
  const [fuel, setFuel] = useState(58)
  const [storyStep, setStoryStep] = useState(0)
  const [storyOpen, setStoryOpen] = useState(false)
  const part = parts.find((item) => item.id === selectedPart) ?? parts[0]
  const lift = Math.round(60 + speed * 0.28 + angle * 8)
  const drag = Math.round(18 + speed * 0.16 + Math.max(angle, 0) * 2)
  const mass = 46 + Math.round(passengers * 0.08) + Math.round(fuel * 0.18)

  return (
    <main>
      <nav className="topbar"><a className="brand" href="#top"><span className="brand-mark">/</span> HOW IT WORKS</a><div className="nav-links"><a href="#forces">Forces</a><a href="#engine">Engine</a><a href="#systems">Systems</a><a href="#lab">Physics lab</a></div><span className="edition">VOL. 01 / AVIATION</span></nav>

      <section className="hero-section" id="top">
        <div className="hero-copy"><p className="eyebrow">A visual field guide to flight <span>01 / 08</span></p><h1>How does an<br /><em>airplane</em> fly?</h1><p className="hero-lede">From a simple wing to thousands of tons in the sky. Follow the invisible forces, spinning machinery and quiet systems that make flight possible.</p><div className="hero-actions"><a className="primary-action" href="#explore">Explore the aircraft <span>↘</span></a><a className="text-action" href="#forces">Start with the forces <span>↓</span></a></div></div>
        <div className="hero-visual"><div className="radar-grid" /><div className="hero-tag tag-one"><b>01</b> AIR MOVES</div><div className="hero-tag tag-two"><b>02</b> WING PUSHES</div><div className="hero-orbit" /><Airplane selected={selectedPart} onSelect={setSelectedPart} /><button className="tap-airplane" onClick={() => { setStoryStep(0); setStoryOpen(true) }}><span className="tap-dot" />Tap the airplane <b>↗</b></button><div className="hero-caption"><span>FLIGHT IS A BALANCE</span><span>WING / ENGINE / SYSTEMS</span></div></div>
      </section>

      {storyOpen && <div className="story-backdrop" role="presentation" onClick={() => setStoryOpen(false)}><section className={`story-modal story-${flightStory[storyStep].visual}`} role="dialog" aria-modal="true" aria-labelledby="story-title" onClick={(event) => event.stopPropagation()}><button className="story-close" aria-label="Close flight story" onClick={() => setStoryOpen(false)}>×</button><div className="story-visual" aria-hidden="true"><div className="story-plane">✦</div><div className="story-arrow arrow-a">↑</div><div className="story-arrow arrow-b">→</div><div className="story-arrow arrow-c">↓</div><div className="story-particles" /></div><div className="story-copy"><span className="story-step">{String(storyStep + 1).padStart(2, '0')} / 04 · {flightStory[storyStep].label}</span><h2 id="story-title">{flightStory[storyStep].title}</h2><p>{flightStory[storyStep].text}</p><div className="story-progress">{flightStory.map((item, index) => <button key={item.label} aria-label={`Go to story step ${index + 1}`} className={storyStep === index ? 'active' : ''} onClick={() => setStoryStep(index)} />)}</div><button className="story-next" onClick={() => storyStep === flightStory.length - 1 ? (setStoryOpen(false), document.querySelector('#explore')?.scrollIntoView({ behavior: 'smooth' })) : setStoryStep(storyStep + 1)}>{storyStep === flightStory.length - 1 ? 'Explore all the parts ↘' : 'Next idea →'}</button></div></section></div>}

      <section className="intro-strip"><div className="section-number">00<span>/</span></div><div><p className="eyebrow">The short answer</p><p className="intro-answer">Air + wings + speed + pressure + thrust = <strong>flight.</strong></p></div><div className="intro-note">This is an original educational visualization. Numbers marked illustrative are models for understanding, not aircraft performance data.</div></section>

      <section className="explore-section section-pad" id="explore"><div className="section-heading"><p className="eyebrow">01 / The machine</p><h2>Meet the aircraft.</h2><p>Every shape has a job. Select a component to look closer.</p></div><div className="explore-grid"><div className="aircraft-panel"><Airplane selected={selectedPart} onSelect={setSelectedPart} /><div className="component-rail">{parts.map((item) => <button key={item.id} className={selectedPart === item.id ? 'active' : ''} onClick={() => setSelectedPart(item.id)}>{item.name}<span>↗</span></button>)}</div></div><article className="detail-panel"><span className="detail-index">COMPONENT / 0{parts.findIndex((item) => item.id === selectedPart) + 1}</span><h3>{part.name}</h3><p className="detail-lede">{part.description}</p><div className="detail-rule" /><p>{part.detail}</p><div className="fact"><span>FIELD NOTE</span><p>{part.fact}</p></div></article></div></section>

      <section className="forces-section section-pad" id="forces"><div className="section-heading split"><div><p className="eyebrow">02 / The balance</p><h2>Four forces.<br /><em>One flight.</em></h2></div><p>Flight is not a single trick. It is a continuous conversation between the air around an aircraft and the forces acting on it.</p></div><div className="force-layout"><div className="force-diagram"><div className="force-arrow force-lift">↑<span>LIFT</span></div><div className="force-arrow force-weight">↓<span>WEIGHT</span></div><div className="force-arrow force-thrust">→<span>THRUST</span></div><div className="force-arrow force-drag">←<span>DRAG</span></div><div className="force-plane">✦<span>AIRCRAFT</span></div></div><div className="control-card"><div className="control-head"><span>LIVE MODEL</span><b>Illustrative values</b></div><label>Air speed <output>{speed} km/h</output><input type="range" min="60" max="300" value={speed} onChange={(event) => setSpeed(Number(event.target.value))} /></label><label>Angle of attack <output>{angle}°</output><input type="range" min="-5" max="20" value={angle} onChange={(event) => setAngle(Number(event.target.value))} /></label><div className="metric-row"><div><span>LIFT</span><strong>{lift}<small> units</small></strong></div><div><span>DRAG</span><strong>{drag}<small> units</small></strong></div><div><span>STATE</span><strong>{angle > 14 ? 'STALL' : angle > 8 ? 'CLIMB' : 'CRUISE'}</strong></div></div><p className="micro-note">Increase speed and lift rises quickly. Increase angle too far and the smooth airflow separates: a stall.</p></div></div></section>

      <section className="learning-section section-pad"><div className="section-heading split"><div><p className="eyebrow">03 / How wings work</p><h2>Start simple.<br /><em>Go deeper.</em></h2></div><div className="level-switch" role="group" aria-label="Choose learning level">{(['simple', 'deeper', 'technical'] as const).map((item) => <button key={item} className={level === item ? 'active' : ''} onClick={() => setLevel(item)}>{item}</button>)}</div></div><div className="lesson-grid"><div className="wing-lab"><svg viewBox="0 0 520 260" role="img" aria-label="Airflow around a wing"><path className="stream stream-a" d="M0 76 C130 76 180 40 280 58 S410 73 520 48" /><path className="stream stream-b" d="M0 130 C140 130 200 104 295 116 S410 122 520 110" /><path className="stream stream-c" d="M0 185 C140 185 200 210 295 191 S410 173 520 179" /><path d="M138 144 C207 112 274 113 388 139 C300 168 216 174 138 144Z" fill="#c9dbd5" stroke="#1d4e5a" strokeWidth="3" /><path d="M137 144 C205 133 271 133 388 139" stroke="#f1b45d" strokeWidth="4" /></svg><span className="air-label label-top">faster flow / lower pressure</span><span className="air-label label-bottom">air is redirected down</span></div><div className="lesson-copy"><span className="lesson-kicker">LEVEL {level === 'simple' ? '1' : level === 'deeper' ? '2' : '3'}</span><h3>{level === 'simple' ? 'A wing meets the air.' : level === 'deeper' ? 'A wing changes momentum.' : 'Lift is a field, not a slogan.'}</h3><p>{level === 'simple' ? 'As the airplane moves, air meets the wing. The wing turns some of that air downward, and the air pushes the wing upward in response.' : level === 'deeper' ? 'The pressure pattern around an airfoil and the downward deflection of air are two views of the same interaction. Angle of attack changes the pattern and therefore changes lift.' : 'In an engineering model, lift depends on density, speed, wing area and lift coefficient: L = 1/2 rho V2 S C_L. C_L captures the shape and angle effects.'}</p><div className="lesson-points"><span><b>01</b> Airflow</span><span><b>02</b> Momentum</span><span><b>03</b> Pressure</span></div></div></div></section>

      <section className="engine-section section-pad" id="engine"><div className="section-heading split"><div><p className="eyebrow">04 / The power plant</p><h2>Thrust is a<br /><em>flow problem.</em></h2></div><p>Inside a turbofan, air travels through a carefully staged energy exchange. Click a stage to trace the journey.</p></div><div className="engine-switch"><button className={engineMode === 'external' ? 'active' : ''} onClick={() => setEngineMode('external')}>External view</button><button className={engineMode === 'cutaway' ? 'active' : ''} onClick={() => setEngineMode('cutaway')}>Cutaway view</button></div><div className={`engine-visual ${engineMode}`}><div className="engine-shell"><div className="fan spinning" /><div className="engine-stage compressor"><span>02</span><b>COMPRESSOR</b></div><div className="engine-stage combustor"><span>03</span><b>COMBUSTOR</b></div><div className="engine-stage turbine"><span>04</span><b>TURBINE</b></div><div className="engine-stage nozzle"><span>05</span><b>EXHAUST</b></div><div className="particle-stream" /></div><div className="engine-flow"><span>AIR IN</span><i>→</i><span>COMPRESS</span><i>→</i><span>BURN</span><i>→</i><span>ACCELERATE</span></div></div></section>

      <section className="systems-section section-pad" id="systems"><div className="section-heading"><p className="eyebrow">05 / The invisible infrastructure</p><h2>Systems keep the<br /><em>story moving.</em></h2></div><div className="systems-grid">{['Fuel routes energy', 'Hydraulics move force', 'Electricity powers decisions', 'Pressurization makes altitude livable'].map((title, index) => <article className="system-card" key={title}><span>0{index + 1}</span><div className={`system-glyph glyph-${index}`} /><h3>{title}</h3><p>{['Tanks, pumps and lines meter fuel to each engine. Redundancy keeps the journey resilient.', 'Fluid pressure turns a small control input into large, precise movements at the surfaces and gear.', 'Generators feed computers, lighting, navigation and cabin systems through separated buses.', 'Engine air is conditioned and regulated so the cabin remains comfortable above the weather.'][index]}</p><a href="#lab">Trace the system ↗</a></article>)}</div></section>

      <section className="flight-section section-pad"><div className="section-heading split"><div><p className="eyebrow">06 / The journey</p><h2>One flight,<br /><em>seven states.</em></h2></div><p>Choose a moment in the timeline. The physical story changes, but the four forces are always there.</p></div><div className="timeline">{phases.map((item, index) => <button className={phase === index ? 'active' : ''} key={item.name} onClick={() => setPhase(index)}><span>{item.icon}</span><b>{item.name}</b><small>{item.note}</small></button>)}</div><div className="phase-readout"><div className="phase-counter">0{phase + 1}<span>/ 07</span></div><div><span className="eyebrow">CURRENT STATE</span><h3>{phases[phase].name}</h3><p>{phases[phase].note} {phase === 2 && 'Thrust rises, speed builds, and the wings begin to carry the aircraft.'}</p></div><div className="phase-stat"><span>ENERGY</span><strong>{phase < 2 ? 'LOW' : phase === 4 ? 'BALANCED' : 'RISING'}</strong></div></div></section>

      <section className="lab-section section-pad" id="lab"><div className="lab-header"><div><p className="eyebrow">07 / Physics lab</p><h2>Change the load.<br /><em>See the balance.</em></h2></div><p>A simplified loading model. Adjust passengers and fuel to see why mass matters. This is an educational visualization, not a flight-planning tool.</p></div><div className="lab-grid"><div className="loading-plane"><div className="load-bar"><span style={{ width: `${passengers}%` }} /></div><div className="load-cabin"><span className="load-front" /><span className="load-back" /></div><div className="load-wheel" /></div><div className="sliders"><label>Passengers <output>{passengers} people</output><input type="range" min="0" max="100" value={passengers} onChange={(event) => setPassengers(Number(event.target.value))} /></label><label>Fuel load <output>{fuel}%</output><input type="range" min="0" max="100" value={fuel} onChange={(event) => setFuel(Number(event.target.value))} /></label><div className="mass-result"><span>ILLUSTRATIVE TAKEOFF MASS</span><strong>{mass} <small>tonnes</small></strong><p>More mass means more lift is needed. Lift can come from more speed, more wing area, or a changed angle of attack.</p></div></div></div></section>

      <section className="control-section section-pad"><div className="section-heading split"><div><p className="eyebrow">08 / Human input</p><h2>Three axes.<br /><em>One pilot.</em></h2></div><p>Control surfaces change how aerodynamic forces act around the aircraft. Try each motion.</p></div><div className={`control-plane ${control}`}><div className="control-aircraft">✦</div><div className="axis-line x">ROLL</div><div className="axis-line y">PITCH</div><div className="axis-line z">YAW</div></div><div className="control-buttons">{[['roll-left', 'Roll left'], ['pitch-up', 'Pitch up'], ['yaw-right', 'Yaw right']].map(([id, label]) => <button key={id} className={control === id ? 'active' : ''} onClick={() => setControl(id)}>{label}<span>↗</span></button>)}</div><p className="control-explain">{control === 'roll-left' ? 'Ailerons move differentially, making one wing rise and the other fall.' : control === 'pitch-up' ? 'The elevator changes the tail force, rotating the nose around the lateral axis.' : control === 'yaw-right' ? 'The rudder creates a side force at the tail, rotating the nose around the vertical axis.' : 'Select a motion to see the aircraft respond.'}</p></section>

      <section className="closing-section"><p className="eyebrow">End of volume one</p><h2>Now you know<br /><em>how an airplane flies.</em></h2><div className="closing-points"><span><b>WINGS</b> create lift.</span><span><b>ENGINES</b> create thrust.</span><span><b>STRUCTURES</b> carry loads.</span><span><b>SYSTEMS</b> keep everything working.</span><span><b>PHYSICS</b> makes flight possible.</span></div><p className="next-question">But that's only one machine.<br /><strong>What should we take apart next?</strong></p><div className="future-topics"><span>Refrigerator <i>next</i></span><span>Car engine <i>soon</i></span><span>Computer <i>soon</i></span></div></section>
      <section className="sources-section" id="sources"><p className="eyebrow">Reference desk</p><h2>Go further.</h2><div className="source-list"><a href="https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/" target="_blank" rel="noreferrer">NASA Glenn / Beginner's Guide to Aeronautics <span>↗</span></a><a href="https://www.faa.gov/regulations_policies/handbooks_manuals/aviation" target="_blank" rel="noreferrer">FAA / Aviation handbooks and manuals <span>↗</span></a><a href="https://www.grc.nasa.gov/www/k-12/airplane/forces.html" target="_blank" rel="noreferrer">NASA / Forces on an airplane <span>↗</span></a></div><p className="source-note">Original visualizations and educational presentation by Orphan. Scientific references are listed for further reading; this site does not reproduce their text or diagrams.</p></section>
      <footer><span className="brand"><span className="brand-mark">/</span> HOW IT WORKS</span><span>Original visualizations & educational presentation: Orphan</span><a href="#sources">Sources & further reading ↗</a><span>© 2026 / VOL. 01</span></footer>
    </main>
  )
}

export default App
