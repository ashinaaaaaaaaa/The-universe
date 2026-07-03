import { PlanetData, SpaceMissionData, TimelineEvent, ConstellationData, ConspiracyTheoryData } from './types';

export const planetsData: PlanetData[] = [
  {
    id: 'sun',
    name: 'The Sun',
    type: 'star',
    overview: 'The Sun is the yellow dwarf star at the center of our Solar System, containing 99.8% of the entire solar system’s mass and generating immense energy via thermonuclear fusion.',
    history: 'Studied since antiquity, Galileo first observed solar spots in 1610, revolutionizing astronomy by showing the Sun is not a perfect, unchangeable sphere.',
    formation: 'Formed about 4.6 billion years ago from the gravitational collapse of a giant molecular cloud, triggering hydrogen fusion in its hot core.',
    structure: 'Consists of the Core, Radiative Zone, Convective Zone, Photosphere (surface), Chromosphere, and Corona.',
    size: {
      diameter: '1,392,700 km (109 Earths)',
      radius: '696,340 km',
      mass: '1.989 × 10^30 kg (333,000 Earths)',
      gravity: '274 m/s² (28x Earth)',
      temperature: '15,000,000 °C (Core), 5,500 °C (Surface)'
    },
    orbitRotation: {
      orbitPeriod: '230 million years (around Galactic Center)',
      rotationPeriod: '25-35 Earth Days (differential rotation)',
      magneticField: 'Highly dynamic and strong, reversing polarity every 11 years (solar cycle).'
    },
    atmosphere: 'Composed of the photosphere, chromosphere, transition region, and the extremely hot, outer corona.',
    core: 'The inner 25% where extreme pressure and temperature fuse hydrogen into helium, releasing gamma-ray photons.',
    surface: 'The photosphere, a turbulent layer marked by convective granulations, sunspots, and solar flares.',
    moons: [],
    weather: 'Driven by intense magnetic activity: solar wind, coronal mass ejections (CMEs), and geomagnetic solar storms.',
    missions: ['SOHO', 'Parker Solar Probe', 'Solar Orbiter', 'Aditya-L1'],
    facts: [
      'Light takes 8 minutes and 20 seconds to travel from the Sun to Earth.',
      'The Sun fuses about 600 million tons of hydrogen into helium every second.',
      'Its corona is actually hundreds of times hotter than its surface.'
    ],
    color: '#facc15',
    borderColor: '#eab308',
    glowColor: 'rgba(234, 179, 8, 0.4)',
    distanceFromSun: '0',
    speed: 0,
    radiusScale: 28
  },
  {
    id: 'mercury',
    name: 'Mercury',
    type: 'planet',
    overview: 'Mercury is the smallest and closest planet to the Sun. It experiences extreme temperature swings and is covered in craters like the Moon.',
    history: 'Known since at least Sumerian times (3rd millennium BCE). Named after the swift Roman messenger god due to its fast orbital speed.',
    formation: 'Accreted close to the Sun with an unusually large metallic core, possibly due to a giant collision that stripped away its original mantle.',
    structure: 'Has an exceptionally large iron-nickel core (85% of its radius) surrounded by a thin silicate mantle and crust.',
    size: {
      diameter: '4,879 km (38% of Earth)',
      radius: '2,439 km',
      mass: '3.301 × 10^23 kg (5.5% of Earth)',
      gravity: '3.7 m/s² (38% of Earth)',
      temperature: '-180 °C to 430 °C'
    },
    orbitRotation: {
      orbitPeriod: '88 Earth Days',
      rotationPeriod: '59 Earth Days (3:2 spin-orbit resonance)',
      magneticField: 'Weak but active dipole field, about 1% the strength of Earth’s.'
    },
    atmosphere: 'Virtually non-existent; has an extremely thin, transient exosphere containing helium, sodium, and oxygen.',
    core: 'Solid and liquid iron core, constituting a vast percentage of the planet’s volume.',
    surface: 'Heavily cratered, old plains, and deep scarps (wrinkle ridges) created as the planet cooled and shrank.',
    moons: [],
    weather: 'No weather as we know it, but bombarded by extreme solar radiation and micrometeorites.',
    missions: ['Mariner 10', 'MESSENGER', 'BepiColombo'],
    facts: [
      'A year on Mercury is 88 Earth days, but a single solar day lasts 176 Earth days!',
      'Despite being closest to the Sun, Venus is hotter than Mercury.',
      'Radar observations suggest there is water ice hidden in deep, shadowed polar craters.'
    ],
    color: '#9ca3af',
    borderColor: '#6b7280',
    glowColor: 'rgba(107, 114, 128, 0.3)',
    distanceFromSun: '0.39',
    speed: 0.04,
    radiusScale: 6
  },
  {
    id: 'venus',
    name: 'Venus',
    type: 'planet',
    overview: 'Venus is Earth’s sister planet in size, but a runaway greenhouse effect makes it a toxic pressure-cooker and the hottest planet in our solar system.',
    history: 'The brightest object in the night sky after the Moon, celebrated as the morning or evening star. Named after the Roman goddess of love.',
    formation: 'Formed in the warm inner solar system from silicate rocks and metals, sharing a nearly identical size, density, and composition to Earth.',
    structure: 'Metallic core, silicate mantle, and a thin basaltic crust shaped by widespread volcanic resurfacing.',
    size: {
      diameter: '12,104 km (95% of Earth)',
      radius: '6,051 km',
      mass: '4.867 × 10^24 kg (81.5% of Earth)',
      gravity: '8.87 m/s² (90% of Earth)',
      temperature: '460 °C (constant day & night)'
    },
    orbitRotation: {
      orbitPeriod: '225 Earth Days',
      rotationPeriod: '243 Earth Days (Retrograde - spins backwards)',
      magneticField: 'No internal dynamo; has a weak induced magnetosphere from the solar wind interaction with its ionosphere.'
    },
    atmosphere: 'Extremely dense; 96.5% carbon dioxide, with thick clouds of sulfuric acid. Surface pressure is 92 times Earth’s.',
    core: 'Iron-nickel core, likely partially molten, but lack of rotation prevents a powerful planetary magnetic field.',
    surface: 'Dominated by vast volcanic plains, towering shield volcanoes, and highly deformed highland regions called tesserae.',
    moons: [],
    weather: 'Sulfuric acid rain (evaporates before hitting ground), hyper-dense winds, and permanent high-altitude carbon dioxide storms.',
    missions: ['Venera series (USSR)', 'Magellan', 'Akatsuki', 'DAVINCI / VERITAS (Future)'],
    facts: [
      'Venus spins backwards, meaning the Sun rises in the West and sets in the East.',
      'A day on Venus (rotation) is longer than its entire year (orbit)!',
      'Soviet Venera landers survived only about 2 hours on the surface before being crushed and melted.'
    ],
    color: '#f59e0b',
    borderColor: '#d97706',
    glowColor: 'rgba(217, 119, 6, 0.3)',
    distanceFromSun: '0.72',
    speed: 0.015,
    radiusScale: 10
  },
  {
    id: 'earth',
    name: 'Earth',
    type: 'planet',
    overview: 'Earth is our home planet, the only known celestial body harboring life, and the only world in the cosmos with liquid surface water.',
    history: 'Formed 4.54 billion years ago. Human civilization arose in the Holocene epoch, developing astronomical tools to study our planetary home and beyond.',
    formation: 'Accreted from the solar nebula. A giant impact with a Mars-sized body (Theia) created the Moon and remelted the infant Earth.',
    structure: 'Solid iron inner core, liquid outer core, convective mantle, and a dynamic plate-tectonic crust.',
    size: {
      diameter: '12,742 km',
      radius: '6,371 km',
      mass: '5.972 × 10^24 kg',
      gravity: '9.81 m/s²',
      temperature: '-89 °C to 58 °C (average 15 °C)'
    },
    orbitRotation: {
      orbitPeriod: '365.25 Days',
      rotationPeriod: '23 Hours, 56 Minutes',
      magneticField: 'Strong magnetosphere generated by the convection of liquid iron in the outer core, protecting life from solar winds.'
    },
    atmosphere: '78% nitrogen, 21% oxygen, with traces of argon, water vapor, and carbon dioxide. Perfectly balanced for complex life.',
    core: 'Solid iron-nickel inner sphere (5,400 °C) inside a fluid outer core that powers the geodynamo.',
    surface: '71% covered in salt-water oceans; 29% terrestrial continents featuring mountains, valleys, and active volcanic zones.',
    moons: [{ name: 'The Moon', description: 'Earth’s only permanent natural satellite, stabilizing our planet’s axial tilt.' }],
    weather: 'Complex climate cycles driven by water evaporation, rotation, solar heating, and atmospheric jet streams.',
    missions: ['Apollo', 'ISS', 'Hubble', 'Landsat', 'Sentinel'],
    facts: [
      'Earth is the only planet in the solar system not named after a mythological god.',
      'The planet’s magnetic poles actively drift and completely reverse every few hundred thousand years.',
      'Plate tectonics recycle carbon, acting as a natural global thermostat to stabilize Earth’s long-term climate.'
    ],
    color: '#3b82f6',
    borderColor: '#1d4ed8',
    glowColor: 'rgba(29, 78, 216, 0.3)',
    distanceFromSun: '1.0',
    speed: 0.01,
    radiusScale: 11
  },
  {
    id: 'moon',
    name: 'The Moon',
    type: 'moon',
    overview: 'The Moon is Earth’s only natural satellite, a scarred rocky world that drives our ocean tides and stabilizes Earth’s axial tilt.',
    history: 'The first celestial body visited by humans (Apollo 11, July 1969). Its phases have guided human calendars for thousands of years.',
    formation: 'Formed about 4.5 billion years ago from the debris of a titanic collision between the proto-Earth and a Mars-sized planet named Theia.',
    structure: 'Small metallic core, rocky mantle, and a crust made of anorthosite rock and basalt.',
    size: {
      diameter: '3,474 km (27% of Earth)',
      radius: '1,737 km',
      mass: '7.342 × 10^22 kg (1.2% of Earth)',
      gravity: '1.62 m/s² (16.6% of Earth)',
      temperature: '-130 °C to 120 °C'
    },
    orbitRotation: {
      orbitPeriod: '27.3 Earth Days (Tidally locked)',
      rotationPeriod: '27.3 Earth Days',
      magneticField: 'Practically none today, though magnetized crustal rocks indicate an ancient core dynamo.'
    },
    atmosphere: 'Nearly a vacuum, with a trace exosphere of helium, neon, and hydrogen.',
    core: 'Small solid iron core, representing only about 1-2% of its total mass.',
    surface: 'Divided into bright cratered highlands and dark, flat volcanic plains called maria (Latin for "seas").',
    moons: [],
    weather: 'No atmospheric weather. Bombarded by solar wind, space dust, and cosmic rays.',
    missions: ['Apollo', 'Luna (USSR)', 'LCROSS', 'Chang’e (China)', 'Artemis (NASA)'],
    facts: [
      'The Moon is tidally locked, meaning we only ever see one side of it from Earth.',
      'The Moon is drifting away from Earth at a rate of 3.8 cm (1.5 inches) per year.',
      'The dark "maria" plains are actually massive, ancient basaltic lava flows.'
    ],
    color: '#cbd5e1',
    borderColor: '#94a3b8',
    glowColor: 'rgba(148, 163, 184, 0.3)',
    distanceFromSun: '1.0', // orbits earth
    speed: 0.12,
    radiusScale: 4
  },
  {
    id: 'mars',
    name: 'Mars',
    type: 'planet',
    overview: 'Mars is the Red Planet, a cold, dry, desert world with polar ice caps, towering extinct volcanoes, and evidence of ancient liquid water.',
    history: 'Recognized for its distinct red hue. Named after the Roman god of war. It is currently the most explored planet by active robotic rovers.',
    formation: 'Formed in the cooler region of the inner solar nebula, but did not grow as large as Earth, leaving it with a thinner atmosphere.',
    structure: 'Iron-sulfur core, silicate mantle, and an iron-oxide rich basalt crust that gives the planet its signature rusty red color.',
    size: {
      diameter: '6,779 km (53% of Earth)',
      radius: '3,389 km',
      mass: '6.417 × 10^23 kg (10.7% of Earth)',
      gravity: '3.71 m/s² (38% of Earth)',
      temperature: '-153 °C to 20 °C (average -60 °C)'
    },
    orbitRotation: {
      orbitPeriod: '687 Earth Days',
      rotationPeriod: '24 Hours, 37 Minutes (nearly identical to Earth)',
      magneticField: 'No global magnetic field; has patchworks of localized, magnetized crustal fields (remnants of an ancient core dynamo).'
    },
    atmosphere: 'Very thin (1% of Earth’s pressure), composed of 95% carbon dioxide, 1.9% nitrogen, and 1.9% argon.',
    core: 'Solid iron-nickel-sulfur core, which does not undergo convection to produce a global magnetic field.',
    surface: 'Rusty iron dust, cratered highlands, massive canyons (Valles Marineris), and Olympus Mons (the solar system’s largest volcano).',
    moons: [
      { name: 'Phobos', description: 'The larger, heavily cratered inner moon, orbiting dangerously close to Mars.' },
      { name: 'Deimos', description: 'The smaller, outer moon, resembling a captured carbonaceous asteroid.' }
    ],
    weather: 'Dry ice (CO2) blizzards at the poles, extreme dust storms that can cover the entire planet, and dust devils.',
    missions: ['Viking', 'Pathfinder', 'Spirit & Opportunity', 'Curiosity', 'Perseverance', 'Hope'],
    facts: [
      'Olympus Mons is a shield volcano three times taller than Mount Everest.',
      'Mars has two polar ice caps made of water ice and frozen carbon dioxide (dry ice).',
      'Liquid water cannot exist on the surface of Mars for long due to the extremely low atmospheric pressure.'
    ],
    color: '#ef4444',
    borderColor: '#b91c1c',
    glowColor: 'rgba(185, 28, 28, 0.3)',
    distanceFromSun: '1.52',
    speed: 0.008,
    radiusScale: 8
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    type: 'planet',
    overview: 'Jupiter is the king of the solar system—a massive gas giant containing more than twice the mass of all other planets combined, with a century-old storm.',
    history: 'The largest planet, named after the king of Roman gods. Its discovery of four large moons by Galileo in 1610 proved that not everything orbits Earth.',
    formation: 'The first planet to form. It swept up the majority of gases (hydrogen and helium) left over after the Sun’s ignition.',
    structure: 'A dense, hot core of rock and ice, surrounded by a deep ocean of liquid metallic hydrogen, topped by a gaseous hydrogen-helium atmosphere.',
    size: {
      diameter: '139,820 km (11x Earth)',
      radius: '69,911 km',
      mass: '1.898 × 10^27 kg (318 Earths)',
      gravity: '24.79 m/s² (2.5x Earth)',
      temperature: '-110 °C (Surface clouds)'
    },
    orbitRotation: {
      orbitPeriod: '12 Earth Years',
      rotationPeriod: '9 Hours, 56 Minutes (fastest spin in Solar System)',
      magneticField: 'Enormously powerful magnetosphere (14 times stronger than Earth’s), trapping deadly rings of charged particles.'
    },
    atmosphere: 'Dense bands of hydrogen and helium, divided into colorful belts (sinking gas) and zones (rising gas) with active cyclones.',
    core: 'Dense and fuzzy central core of heavy elements under millions of atmospheres of pressure.',
    surface: 'No solid surface; the atmosphere simply transitions into a dense, high-pressure fluid ocean of liquid hydrogen.',
    moons: [
      { name: 'Io', description: 'The most volcanically active body in the Solar System, squeezed by Jovian tides.' },
      { name: 'Europa', description: 'A frozen ice world harboring a vast, liquid subsurface ocean that could host life.' },
      { name: 'Ganymede', description: 'The largest moon in the Solar System, even larger than the planet Mercury.' },
      { name: 'Callisto', description: 'A heavily cratered, ancient ice-rock world with a potential salty ocean.' }
    ],
    weather: 'Sustained storms like the Great Red Spot—a massive anticyclone wider than Earth that has raged for at least 300 years.',
    missions: ['Pioneer', 'Voyager', 'Galileo', 'Juno', 'JUICE (Active)', 'Europa Clipper (Future)'],
    facts: [
      'Jupiter’s magnetic tail is so massive it stretches past the orbit of Saturn.',
      'If Jupiter had been about 80 times more massive, it would have ignited as a star.',
      'Its moon Europa has twice as much water as all of Earth’s oceans combined.'
    ],
    color: '#f97316',
    borderColor: '#ea580c',
    glowColor: 'rgba(234, 88, 12, 0.3)',
    distanceFromSun: '5.20',
    speed: 0.003,
    radiusScale: 18
  },
  {
    id: 'saturn',
    name: 'Saturn',
    type: 'planet',
    overview: 'Saturn is the jewel of the solar system, famous for its magnificent, extensive ring system made of billions of ice and rock particles.',
    history: 'Observed by ancient stargazers. Galileo saw its rings in 1610 but mistook them for ears. Christiaan Huygens identified them as rings in 1655.',
    formation: 'Formed from gas and dust shortly after Jupiter. It gathered massive amounts of helium and hydrogen gas from the protoplanetary disk.',
    structure: 'A rocky core, surrounded by liquid metallic hydrogen, a layer of liquid molecular hydrogen, and a outer gaseous atmosphere.',
    size: {
      diameter: '116,460 km (9.5x Earth)',
      radius: '58,232 km',
      mass: '5.683 × 10^26 kg (95 Earths)',
      gravity: '10.44 m/s² (106% of Earth)',
      temperature: '-140 °C'
    },
    orbitRotation: {
      orbitPeriod: '29 Earth Years',
      rotationPeriod: '10 Hours, 42 Minutes',
      magneticField: 'Slightly weaker than Jupiter’s, but symmetric and highly aligned with its rotational axis.'
    },
    atmosphere: 'Hydrogen and helium, featuring high-speed jet streams exceeding 1,800 km/h and a persistent hexagonal storm at its north pole.',
    core: 'Rocky and icy core, about 9 to 22 times the mass of Earth.',
    surface: 'No solid surface; gas densities increase with depth until compressing into a liquid ocean.',
    moons: [
      { name: 'Titan', description: 'The second largest moon, with a thick orange nitrogen atmosphere and liquid methane lakes.' },
      { name: 'Enceladus', description: 'A tiny ice moon with global oceans spraying water plumes into space from geysers.' },
      { name: 'Mimas', description: 'Known as the "Death Star" moon due to its enormous Herschel impact crater.' }
    ],
    weather: 'Ammonia ice clouds, massive lightning storms, and a giant polar vortex surrounded by a perfect hexagon.',
    missions: ['Pioneer 11', 'Voyager 1 & 2', 'Cassini-Huygens'],
    facts: [
      'Saturn is the least dense planet; if you could find a bathtub big enough, Saturn would float in water!',
      'The rings are incredibly wide (282,000 km) but exceptionally thin (averaging just 10 meters).',
      'The spacecraft Cassini launched the Huygens probe, which landed on Titan in 2005.'
    ],
    color: '#eab308',
    borderColor: '#ca8a04',
    glowColor: 'rgba(202, 138, 4, 0.3)',
    distanceFromSun: '9.58',
    speed: 0.0015,
    radiusScale: 15
  },
  {
    id: 'uranus',
    name: 'Uranus',
    type: 'planet',
    overview: 'Uranus is an ice giant that orbits the Sun tipped completely on its side, making its magnetic poles and seasonal cycles unique.',
    history: 'The first planet discovered in the modern era, spotted by William Herschel in 1781 using a telescope. Named after the Greek god of the sky.',
    formation: 'Formed from ice, rock, and gas about 4 billion years ago, likely closer to the Sun before migrating outwards to its current orbit.',
    structure: 'An outer hydrogen-helium atmosphere, an icy mantle of water, ammonia, and methane, and a small rocky core.',
    size: {
      diameter: '50,724 km (4x Earth)',
      radius: '25,362 km',
      mass: '8.681 × 10^25 kg (14.5 Earths)',
      gravity: '8.69 m/s² (89% of Earth)',
      temperature: '-224 °C (Coldest planet)'
    },
    orbitRotation: {
      orbitPeriod: '84 Earth Years',
      rotationPeriod: '17 Hours, 14 Minutes (retrograde, tipped 97.8 degrees)',
      magneticField: 'Asymmetric and tilted 59 degrees away from its rotational axis, offset from the planet’s center.'
    },
    atmosphere: 'Hydrogen, helium, and methane. Methane absorbs red light, giving the planet its beautiful pale cyan/aquamarine color.',
    core: 'Small rocky iron-nickel core at its center.',
    surface: 'No solid surface; mantle consists of high-pressure, hot fluids of water, methane, and ammonia ice.',
    moons: [
      { name: 'Titania', description: 'The largest moon of Uranus, marked by deep canyons and impact craters.' },
      { name: 'Miranda', description: 'Has the most bizarre, jumbled surface in the solar system, looking like a jigsaw puzzle.' }
    ],
    weather: 'Extremely cold and quiet, though Voyager 2 recorded wind speeds up to 900 km/h.',
    missions: ['Voyager 2 (only flyby, 1986)'],
    facts: [
      'Uranus rotates almost vertically, like a rolling bowling ball, possibly due to a ancient crash with an earth-sized body.',
      'Because of its tilt, one pole has 42 years of sunlight followed by 42 years of complete darkness.',
      'Uranus has 13 faint, dark rings made of dark organic matter and dust.'
    ],
    color: '#22d3ee',
    borderColor: '#0891b2',
    glowColor: 'rgba(8, 145, 178, 0.3)',
    distanceFromSun: '19.22',
    speed: 0.0006,
    radiusScale: 12
  },
  {
    id: 'neptune',
    name: 'Neptune',
    type: 'planet',
    overview: 'Neptune is a dark, cold ice giant whipped by supersonic winds, and was the first planet discovered entirely by mathematical prediction.',
    history: 'Discovered in 1846 by Johann Galle based on gravitational anomalies in Uranus’s orbit calculated by Urbain Le Verrier.',
    formation: 'Formed from ices and rocks in the outer solar nebula. Gravitational migrations pushed it into the outermost planetary slot.',
    structure: 'Rocky core, a massive liquid/ice mantle of water, ammonia, and methane, and a thick hydrogen-helium gaseous outer envelope.',
    size: {
      diameter: '49,244 km (3.8x Earth)',
      radius: '24,622 km',
      mass: '1.024 × 10^26 kg (17 Earths)',
      gravity: '11.15 m/s² (114% of Earth)',
      temperature: '-214 °C'
    },
    orbitRotation: {
      orbitPeriod: '165 Earth Years',
      rotationPeriod: '16 Hours',
      magneticField: 'Tilted at 47 degrees to its rotational axis and offset, powered by convection in a conducting fluid shell.'
    },
    atmosphere: 'Hydrogen, helium, and methane, with high-altitude white clouds of frozen ammonia and massive dark vortices.',
    core: 'Iron, nickel, and silicates, slightly larger than Uranus’s core.',
    surface: 'Fluid ice-rock mantle, slowly transitioning into a dense gas.',
    moons: [
      { name: 'Triton', description: 'A frozen moon with nitrogen geysers that orbits Neptune in retrograde (backwards).' }
    ],
    weather: 'The solar system’s most violent weather: winds reach up to 2,100 km/h, generating massive storms like the Great Dark Spot.',
    missions: ['Voyager 2 (only flyby, 1989)'],
    facts: [
      'Neptune’s blue color is a deeper, more vivid azure than Uranus’s, likely due to an unidentified atmospheric component.',
      'Triton is slowly spiraling closer to Neptune and will eventually be ripped apart by tidal forces to form a ring.',
      'Pluto’s eccentric orbit occasionally crosses inside Neptune’s, making Neptune the furthest planet.'
    ],
    color: '#3b82f6',
    borderColor: '#2563eb',
    glowColor: 'rgba(37, 99, 235, 0.3)',
    distanceFromSun: '30.05',
    speed: 0.0003,
    radiusScale: 12
  }
];

export const spaceMissionsData: SpaceMissionData[] = [
  {
    id: 'voyager1',
    name: 'Voyager 1',
    launchDate: 'September 5, 1977',
    launchVehicle: 'Titan IIIE-Centaur',
    launchLocation: 'Cape Canaveral, USA',
    builder: 'Jet Propulsion Laboratory (JPL)',
    launcher: 'NASA',
    objectives: [
      'Conduct close flybys of Jupiter and Saturn.',
      'Study Saturn’s largest moon, Titan.',
      'Explore the outer boundaries of the solar system and enter interstellar space.'
    ],
    timeline: [
      { date: 'Sep 1977', event: 'Launched from Cape Canaveral' },
      { date: 'Mar 1979', event: 'Jupiter flyby, discovering active volcanoes on Io' },
      { date: 'Nov 1980', event: 'Saturn flyby, mapping Titan’s atmosphere' },
      { date: 'Aug 2012', event: 'Crossed the Heliopause, entering Interstellar Space' }
    ],
    distanceTraveled: 'Over 24 billion kilometers',
    currentLocation: 'Interstellar Space (leaving the Heliosphere)',
    achievements: [
      'First spacecraft to enter interstellar space.',
      'Discovered Jupiter’s rings and active volcanic eruptions on Io.',
      'Carried the Golden Record, a time capsule of Earth’s sounds and cultures.'
    ],
    facts: [
      'Voyager 1 is the most distant man-made object in history.',
      'It takes over 22 hours for a radio signal to travel from Voyager 1 back to Earth.',
      'Its onboard computer has less memory than a modern smart car key.'
    ],
    status: 'active',
    imagePlaceholder: 'voyager_1_spacecraft'
  },
  {
    id: 'voyager2',
    name: 'Voyager 2',
    launchDate: 'August 20, 1977',
    launchVehicle: 'Titan IIIE-Centaur',
    launchLocation: 'Cape Canaveral, USA',
    builder: 'Jet Propulsion Laboratory (JPL)',
    launcher: 'NASA',
    objectives: [
      'Perform a grand tour of all four gas giant planets.',
      'Conduct the first and only close encounters with Uranus and Neptune.',
      'Explore interstellar space beyond the solar wind boundary.'
    ],
    timeline: [
      { date: 'Aug 1977', event: 'Launched ahead of Voyager 1' },
      { date: 'Jul 1979', event: 'Jupiter flyby' },
      { date: 'Aug 1981', event: 'Saturn flyby' },
      { date: 'Jan 1986', event: 'First and only flyby of Uranus' },
      { date: 'Aug 1989', event: 'First and only flyby of Neptune' },
      { date: 'Nov 2018', event: 'Entered Interstellar Space' }
    ],
    distanceTraveled: 'Over 20 billion kilometers',
    currentLocation: 'Interstellar Space',
    achievements: [
      'Only spacecraft to visit all four outer gas and ice giants.',
      'Discovered 5 new moons of Neptune and 10 of Uranus.',
      'Confirmed the active nitrogen geysers on Neptune’s moon Triton.'
    ],
    facts: [
      'Voyager 2 was actually launched two weeks BEFORE Voyager 1 on a slower orbital trajectory.',
      'Like its twin, Voyager 2 carries a gold-plated copper phonograph record of Earth.',
      'It discovered Neptune’s "Great Dark Spot" storm system in 1989.'
    ],
    status: 'active',
    imagePlaceholder: 'voyager_2_spacecraft'
  },
  {
    id: 'cassini',
    name: 'Cassini-Huygens',
    launchDate: 'October 15, 1997',
    launchVehicle: 'Titan IVB-Centaur',
    launchLocation: 'Cape Canaveral, USA',
    builder: 'NASA / ESA / ASI (Italy)',
    launcher: 'NASA',
    objectives: [
      'Insert into orbit around Saturn and study its atmosphere, rings, and magnetic field.',
      'Land the European Huygens probe on Saturn’s giant moon, Titan.',
      'Explore Saturn’s moons, particularly Enceladus and its hydrothermal geysers.'
    ],
    timeline: [
      { date: 'Oct 1997', event: 'Launched' },
      { date: 'Jul 2004', event: 'Entered orbit around Saturn' },
      { date: 'Jan 2005', event: 'Huygens probe successfully lands on Titan' },
      { date: 'Sep 2017', event: 'Grand Finale plunge into Saturn’s atmosphere to prevent contamination' }
    ],
    distanceTraveled: '7.8 billion kilometers',
    currentLocation: 'Destroyed (vessel vaporized in Saturn’s atmosphere)',
    achievements: [
      'First spacecraft to orbit Saturn.',
      'Discovered water-ice geysers venting from the south pole of Enceladus.',
      'Revealed liquid hydrocarbon (methane and ethane) lakes on Titan’s surface.'
    ],
    facts: [
      'Huygens was the first and only landing in the outer solar system.',
      'The spacecraft was safely crashed into Saturn to protect Enceladus and Titan from potential bacterial contamination from Earth.',
      'Cassini revealed that Saturn’s rings are an incredibly dynamic structure with waves and propeller-like features.'
    ],
    status: 'completed',
    imagePlaceholder: 'cassini_spacecraft'
  },
  {
    id: 'jwst',
    name: 'James Webb Space Telescope (JWST)',
    launchDate: 'December 25, 2021',
    launchVehicle: 'Ariane 5',
    launchLocation: 'Kourou, French Guiana',
    builder: 'Northrop Grumman / Ball Aerospace',
    launcher: 'NASA / ESA / CSA (Canada)',
    objectives: [
      'Peer back 13.5 billion years to see the first stars and galaxies forming.',
      'Analyze the atmospheres of distant exoplanets for biosignatures.',
      'Study stellar nurseries and dust-obscured stellar systems in infrared light.'
    ],
    timeline: [
      { date: 'Dec 2021', event: 'Launched on Christmas Day' },
      { date: 'Jan 2022', event: 'Arrived at Sun-Earth Lagrange Point 2 (L2)' },
      { date: 'Mar 2022', event: 'Completed complex golden mirror alignment' },
      { date: 'Jul 2022', event: 'Released first stunning deep field color images' }
    ],
    distanceTraveled: 'Orbiting 1.5 million km from Earth at L2',
    currentLocation: 'L2 Lagrange Point',
    achievements: [
      'Captured the oldest, most distant galaxies ever seen (dating back to 300 million years after Big Bang).',
      'Detected water, carbon dioxide, and methane in exoplanetary atmospheres.',
      'Imaged pillars of creation and cosmic cliffs in unprecedented, dust-penetrating detail.'
    ],
    facts: [
      'JWST’s primary mirror is made of 18 hexagonal segments plated in a micro-layer of real gold.',
      ' Webb operates at nearly absolute zero (-233 °C) behind an ultra-thin 5-layer tennis-court-sized sunshield.',
      'Its infrared sensitivity allows it to see through thick dust clouds that block visible-light telescopes.'
    ],
    status: 'active',
    imagePlaceholder: 'jwst_telescope'
  }
];

export const timelineEvents: TimelineEvent[] = [
  {
    year: '-13.8 Billion Years',
    title: 'The Big Bang',
    description: 'The universe begins as an infinitely hot, dense singularity. In a fraction of a second, space inflates exponentially (Cosmic Inflation).',
    category: 'cosmic'
  },
  {
    year: '+380,000 Years',
    title: 'Recombination & Cosmic Microwave Background (CMB)',
    description: 'The universe cools enough for protons to capture electrons, forming neutral hydrogen. The universe becomes transparent, releasing the CMB radiation.',
    category: 'cosmic'
  },
  {
    year: '+400 Million Years',
    title: 'The Cosmic Dawn',
    description: 'Gravity pulls hydrogen and helium clouds together, igniting the very first stars (Population III stars) and ending the Cosmic Dark Ages.',
    category: 'cosmic'
  },
  {
    year: '-4.6 Billion Years',
    title: 'Formation of the Solar System',
    description: 'A molecular gas cloud collapses under its own gravity, creating the Sun at its center and a protoplanetary disk of dust that accretes into planets.',
    category: 'cosmic'
  },
  {
    year: '1609 CE',
    title: 'Galileo’s Telescope',
    description: 'Galileo Galilei builds his first refracting telescope, discovering lunar craters, solar spots, and the four large moons of Jupiter.',
    category: 'scientific'
  },
  {
    year: '1915 CE',
    title: 'Einstein’s General Relativity',
    description: 'Albert Einstein publishes his theory of general relativity, showing gravity is the bending of space-time by mass, predicting black holes and an expanding universe.',
    category: 'scientific'
  },
  {
    year: '1969 CE',
    title: 'Apollo 11 Moon Landing',
    description: 'Neil Armstrong and Buzz Aldrin become the first humans to walk on another celestial body, returning 22 kg of lunar rocks.',
    category: 'exploration'
  },
  {
    year: '1990 CE',
    title: 'Hubble Space Telescope Launch',
    description: 'NASA launches the Hubble Space Telescope into Low Earth Orbit, overcoming atmospheric distortion to capture pristine, iconic deep-space images.',
    category: 'exploration'
  },
  {
    year: '2015 CE',
    title: 'First Direct Detection of Gravitational Waves',
    description: 'LIGO detectors capture ripples in space-time from two colliding black holes 1.3 billion light-years away, proving Einstein’s 100-year-old prediction.',
    category: 'scientific'
  },
  {
    year: '2021 CE',
    title: 'JWST Commences Mission',
    description: 'The largest space telescope in history launches and begins sending back unmatched infrared images of the early universe.',
    category: 'exploration'
  }
];

export const constellationsData: ConstellationData[] = [
  {
    name: 'Orion',
    abbreviation: 'Ori',
    brightestStar: 'Rigel & Betelgeuse',
    season: 'Winter (Northern Hemisphere)',
    description: 'Known as the Hunter, Orion is one of the most recognizable constellations, containing the famous Orion Nebula and three bright stars aligned to form the Hunter’s Belt.',
    stars: [
      { x: 50, y: 15, name: 'Betelgeuse (Red Supergiant)', size: 8 },
      { x: 30, y: 25, name: 'Bellatrix', size: 5 },
      { x: 42, y: 50, name: 'Alnitak (Belt)', size: 4 },
      { x: 50, y: 50, name: 'Alnilam (Belt)', size: 4 },
      { x: 58, y: 50, name: 'Mintaka (Belt)', size: 4 },
      { x: 35, y: 85, name: 'Saiph', size: 5 },
      { x: 65, y: 85, name: 'Rigel (Blue Supergiant)', size: 8 },
      { x: 50, y: 65, name: 'Orion Nebula (M42)', size: 10 } // Nebula placeholder
    ],
    connections: [
      [0, 1], // Betelgeuse to Bellatrix
      [1, 4], // Bellatrix to Mintaka
      [4, 3], [3, 2], // Belt connects
      [2, 0], // Alnitak to Betelgeuse
      [2, 6], // Alnitak to Rigel
      [4, 5], // Mintaka to Saiph
      [5, 6]  // Saiph to Rigel
    ]
  },
  {
    name: 'Ursa Major',
    abbreviation: 'UMa',
    brightestStar: 'Alioth',
    season: 'Year-round (Circumpolar)',
    description: 'The Great Bear, whose prominent asterism, the Big Dipper, is used by navigators to find Polaris (the North Star).',
    stars: [
      { x: 15, y: 35, name: 'Alkaid', size: 4 },
      { x: 30, y: 30, name: 'Mizar', size: 5 },
      { x: 42, y: 32, name: 'Alioth', size: 5 },
      { x: 55, y: 40, name: 'Megrez', size: 4 },
      { x: 50, y: 60, name: 'Phad', size: 4 },
      { x: 72, y: 65, name: 'Merak (Pointer)', size: 5 },
      { x: 78, y: 42, name: 'Dubhe (Pointer)', size: 5 }
    ],
    connections: [
      [0, 1], [1, 2], [2, 3], // Handle / Tail
      [3, 4], [4, 5], [5, 6], [6, 3] // The Bowl
    ]
  },
  {
    name: 'Cassiopeia',
    abbreviation: 'Cas',
    brightestStar: 'Schedar',
    season: 'Autumn (Northern Hemisphere)',
    description: 'Representing the vain Queen Cassiopeia in Greek mythology, this circumpolar constellation is easily recognized by its distinctive "W" or "M" shape.',
    stars: [
      { x: 15, y: 30, name: 'Segin', size: 4 },
      { x: 35, y: 55, name: 'Ruchbah', size: 5 },
      { x: 50, y: 35, name: 'Gamma Cassiopeiae', size: 6 },
      { x: 68, y: 60, name: 'Schedar', size: 5 },
      { x: 85, y: 35, name: 'Caph', size: 5 }
    ],
    connections: [
      [0, 1], [1, 2], [2, 3], [3, 4] // W shape lines
    ]
  }
];

export const conspiracyTheoriesData: ConspiracyTheoryData[] = [
  {
    title: 'Moon Landing Hoax Claims',
    claim: 'The United States Apollo Moon landings were faked inside a Hollywood studio directed by Stanley Kubrick, or shot in Area 51, to beat the Soviet Union in the space race.',
    mainstreamScience: 'Twelve astronauts walked on the Moon across six Apollo missions between 1969 and 1972. There is overwhelming physical, logistical, and global scientific proof verifying this achievement.',
    verdict: 'debunked',
    evidenceAnalysis: 'Hundreds of kilograms of moon rocks have been independently analyzed by global laboratories, exhibiting no water and specific solar wind radiation impossible to replicate on Earth. Furthermore, Soviet space tracking stations monitored the radio transmissions of the spacecraft in real-time, and modern high-resolution lunar satellites (like the Lunar Reconnaissance Orbiter) have photographed the lunar lander descent stages, rover tracks, and flags still on the surface.'
  },
  {
    title: 'Ancient Aliens & Cosmic Builders',
    claim: 'Extraterrestrials visited Earth in prehistoric times, building monumental structures like the Egyptian Pyramids, Stonehenge, and Easter Island because ancient humans lacked the technology.',
    mainstreamScience: 'Ancient civilisations possessed highly sophisticated engineering, masonry, mathematical, and logistical skills. Mainstream archeology fully documents the domestic tools, quarries, labor settlements, and written ledgers explaining their construction.',
    verdict: 'unsupported',
    evidenceAnalysis: 'Attributing human achievements to extraterrestrials ignores extensive archeological evidence (such as the diaries of Egyptian pyramid builders and carbon-dated quarries) and diminishes human historical ingenuity. No alien physical artifacts, alloys, or technology have ever been discovered in these sites.'
  },
  {
    title: 'Planet X (Nibiru) Cataclysm',
    claim: 'A massive rogue planet called Nibiru or Planet X is on a collision or near-miss trajectory with Earth, which governments are covering up to prevent global panic.',
    mainstreamScience: 'No massive rogue planet exists in the inner solar system. Planetary orbits are highly stable, and any incoming planetary mass would be easily visible to professional and amateur astronomers globally.',
    verdict: 'hoax',
    evidenceAnalysis: 'The gravitational perturbation of an incoming planet would disrupt the orbits of Mars and the outer gas giants long before reaching Earth, which would be visible via telemetry. Astronomers actively monitor the sky for small Near-Earth Objects (NEOs); a giant planet could not go unnoticed.'
  },
  {
    title: 'Secret Space Programs & Area 51',
    claim: 'The US military operates hyper-advanced spacecraft using reverse-engineered alien technology, hiding captured UFOs and extraterrestrial corpses in subterranean facilities at Area 51.',
    mainstreamScience: 'Area 51 (Groom Lake) is an active, classified US military installation primarily used for developing and testing advanced experimental military aircraft (like the U-2 spy plane, SR-71 Blackbird, and F-117 Nighthawk stealth bomber).',
    verdict: 'unsupported',
    evidenceAnalysis: 'While the base is highly secure, leading to wild rumors, no verified physical evidence of extraterrestrial material has ever been provided. Mainstream government declassifications show the "UFO" sightings near Area 51 in the 1950s and 60s coincided with secret high-altitude test flights of shiny titanium spy planes.'
  }
];

export const astronomyNews = [
  {
    title: 'JWST Detects Carbon Dioxide in Exoplanet Atmosphere',
    source: 'NASA / Space Science Institute',
    date: 'June 2026',
    summary: 'The James Webb Space Telescope has captured clear infrared spectral signatures of carbon dioxide in the atmosphere of WASP-39b, a hot gas giant orbiting a sun-like star 700 light-years away.',
    link: 'https://webbtelescope.org/'
  },
  {
    title: 'Parker Solar Probe Survives Closest Approach to the Sun',
    source: 'Johns Hopkins APL / NASA',
    date: 'April 2026',
    summary: 'Sprinting at over 600,000 km/h, the Parker Solar Probe successfully completed its latest close orbit of the Sun, collecting critical data from within the solar corona to solve the coronal heating mystery.',
    link: 'https://parkersolarprobe.jhuapl.edu/'
  },
  {
    title: 'Artemis Program Identifies Lunar South Pole Landing Sites',
    source: 'NASA Artemis Press Room',
    date: 'February 2026',
    summary: 'Lunar Reconnaissance Orbiter data has finalized key safe landing sites near the Shackleton Crater, where permanent shadows trap massive reservoirs of water ice crucial for long-term lunar habitats.',
    link: 'https://www.nasa.gov/artemis/'
  }
];
