const entries=[["Debug Lab","Engineering","A practical lab for reproducing, diagnosing and verifying software failures."],["Prompt & Investor","Strategy","A workspace for prompt systems, product thinking and investment research."],["Founder / Author","Creator archive","The personal archive of BaoHuy and the documented journey behind NEON TRINER."],["Vibe Code × Open","Development","An open workshop for rapid prototyping, collaborative coding and shipping real interfaces."],["2D/3D Product Presentation","Product design","A product stage for material studies, interactive objects and cinematic presentation."],["Cosmic Dimensions","Astronomy","A spatial atlas for cosmic scales, celestial structures and the physics of the universe."],["Motion Forge","Motion design","A motion laboratory for choreography, transitions and interactive feedback."],["Worldbuild","Worldbuilding","A worldbuilding studio for ecosystems, imagined places and coherent fictional systems."],["Evolution","Biology","An interactive account of biological change, adaptation and the branching history of life."],["Coding & Learning","Education","A structured learning environment for programming, algorithms, data and systems thinking."],["Quiet Rooms","Focus and reading","A calm digital retreat for reading, reflection, ambient sound and focused work."],["History, Geography & Nature","Earth studies","A field atlas connecting places, landscapes, natural systems and human geography."],["Art & Creative","Arts","A creative museum for visual art, street culture, design, photography and cultural expression."],["The Game Room","Games","An interactive collection of games, puzzles and playful systems."],["Paper Universe","Publishing","A tactile digital world devoted to books, paper craft, print and editorial design."],["The Money Museum","Economics","A museum of money, trade, markets and economic systems."],["The Weather Room","Atmosphere","A visual weather station for atmospheric processes, storms and changing climate."],["The Art of Time","Timekeeping","A museum of time measurement, calendars, clocks and the human attempt to organize time."],["Maritime History","Navigation","A maritime archive of ships, navigation, sea routes and coastal civilizations."],["Aviation Museum","Flight","A flight museum charting aircraft, aviation engineering and air travel."],["The Human Workshop","Human sciences","An interdisciplinary workshop for the body, mind, behavior and human capability."],["Tiny Worlds","Microscopy","A close-up observatory for miniature structures invisible to the naked eye."],["Disaster Archive","Risk and resilience","A learning archive about natural hazards, their causes, impacts and risk reduction."],["Postcard From Earth","Travel","A visual journey through places, landscapes and cultural encounters around the planet."],["Behind the Curtain","Production","A behind-the-scenes studio revealing how creative and technical experiences are made."],["Letters Never Sent","Writing","A literary archive for letters, essays, personal narratives and the craft of writing."],["The Lost & Found","Collections","A cabinet of curious objects, forgotten stories and recovered fragments."],["Kitchen Chemistry","Food science","A sensory laboratory explaining the chemistry and physics behind cooking."],["Blue Planet","Oceans","An ocean observatory for currents, coastlines, marine habitats and the deep sea."],["Natural History","Biodiversity","A natural history museum spanning plants, animals, fungi, fossils and ecosystems."],["Mineral Kingdom","Geology","A mineral and crystal collection exploring Earth materials, structure and formation."],["Climate Atlas","Climate science","A climate atlas explaining long-term patterns, regional systems and planetary change."],["Archive of Civilizations","Archaeology","An archaeological archive of ancient cities, artifacts and complex societies."],["Language Atlas","Languages","A world atlas of languages, writing systems, linguistic families and living speech."],["World Culture Atlas","Culture","A cultural atlas of traditions, festivals, craft, cuisine and shared human expression."],["Architecture Through Time","Architecture","A journey through architecture, construction methods and the spaces people inhabit."],["Transportation World","Mobility","A transport atlas connecting roads, rail, aviation, shipping and future mobility."],["Human Origins","Anthropology","A scientific journey through human origins, migration and the evidence of ancestry."],["World History Chronicles","History","A chronological world history connecting regions, societies and turning points."],["Artificial Intelligence Frontier","AI","A guide to artificial intelligence, machine learning and responsible systems."],["Neo-City 2100","Future cities","A speculative, evidence-aware city laboratory for urban futures."],["Technology Beyond","Technology","A technology observatory connecting computing, materials, energy and interfaces."],["Quantum Reality","Physics","A visual introduction to quantum physics, experiments and emerging applications."],["Fusion Age","Energy","An energy laboratory exploring fusion science, reactor concepts and deployment challenges."],["Biogenesis Future","Biotechnology","A biotechnology observatory connecting cells, genetics and synthetic biology."],["Orbital Infrastructure","Space engineering","A space infrastructure atlas for satellites, stations, logistics and orbital services."],["Exoplanet Worlds","Planetary science","A field guide to planets beyond our solar system and methods used to find them."],["Stellar Megastructures","Astroengineering","A science gallery separating established astrophysics from hypothetical megastructures."],["Interstellar Civilization","Future studies","A long-horizon study of interstellar travel, settlement and civilization-scale questions."],["NEON WEB FOUNDRY","Development resources","The dedicated workshop of tools, references and verified resources used to build NEON TRINER."],["Visual Storytelling Studio","Storytelling","A studio for communicating ideas through image, sequence, typography and narrative."],["Sound & Music Archive","Sound","A sound archive for instruments, acoustic principles, musical traditions and listening."],["The Color Laboratory","Color science","A color laboratory exploring perception, pigments, light and digital color systems."],["Everyday Engineering","Engineering","An everyday engineering museum explaining the systems behind ordinary objects."],["The Puzzle Society","Logic","A society of puzzles, reasoning challenges and elegant problem-solving techniques."]];
const colors=["#d6b47b","#a8df9b","#d6a9f1","#e4ad83","#d9b4d0","#a6b8ff","#e4c98b","#91c6d9","#9dd7dc","#e9a7a7","#8ed8b4","#b7c7ff"];
const art=["temple","forest","books","ember","bloom","market","orrery","sky","salt","market","books"];
const fieldwork=[
[
["Reproduce the failure","Capture the exact input, environment, expected result and observed failure before changing code."],
["Trace the execution","Follow events through the UI, state, network boundary and rendering pipeline to isolate the first incorrect assumption."],
["Prove the repair","Add a regression test, inspect logs and compare the repaired behavior against the original reproduction."]
],
[
["Prompt architecture","Separate system rules, task context, examples and output contracts so each instruction has a clear job."],
["Product thesis","Define the user, painful workflow, measurable outcome, distribution path and evidence that would invalidate the idea."],
["Capital and risk","Model runway, unit economics, market size and downside scenarios without treating forecasts as facts."]
],
[
["Creator profile","Document the creator role, original supplied portrait, public links and the exact scope of authorship."],
["Evidence-backed journey","Build a dated timeline from repository commits, releases, archived notes and verified milestones only."],
["Project provenance","Connect tools, assets, costs, licenses, changes and test evidence to the modules they actually support."]
],
[
["Prototype loop","Turn a small hypothesis into a working interface, test it with real interaction and keep the experiment reversible."],
["Open collaboration","Use branches, focused issues, readable commits and reviewable changes to make collaboration auditable."],
["Ship discipline","Check accessibility, performance, failure states and deployment configuration before calling a build ready."]
],
[
["Form and silhouette","Compare proportion, negative space and silhouette before adding surface detail or decorative effects."],
["Material and light","Study roughness, metalness, transmission and lighting response across controlled viewing conditions."],
["Presentation stage","Let visitors rotate, inspect, compare and export the object instead of watching a passive product render."]
],
[
["Scale ladder","Move from Earth–Moon distances to planetary systems, stars, galaxies and the observable horizon."],
["Gravity and spacetime","Explore orbital motion, escape velocity, lensing and the evidence behind modern cosmology."],
["Signals from the sky","Compare electromagnetic observations, spectra, redshift and the limits of what instruments can detect."]
],
[
["Motion grammar","Use anticipation, acceleration, overshoot and settling to make interface movement readable."],
["Camera choreography","Plan framing, parallax, focus and spatial continuity before animating individual objects."],
["Interaction feedback","Tie motion to user intent, preserve control and respect reduced-motion preferences."]
],
[
["World rules","Define climate, energy, geography, ecology and social constraints before inventing the inhabitants."],
["Ecological networks","Trace food webs, resource cycles, niches and the consequences of changing one species."],
["Atlas of places","Build coherent regions with terrain, settlement patterns, histories and visual identities."]
],
[
["Evidence of change","Read fossils, comparative anatomy, genetics and biogeography as complementary evidence."],
["Mechanisms of evolution","Explore mutation, selection, drift, gene flow and reproductive isolation through populations."],
["Branches of life","Compare major lineages, convergent adaptations and the deep time behind biodiversity."]
],
[
["Programming foundations","Connect variables, control flow, functions, data structures and debugging to practical problems."],
["Algorithms in motion","Visualize search, sorting, graphs and complexity with inputs visitors can change."],
["Learning studio","Practice retrieval, worked examples and progressively harder challenges with visible feedback."]
],
[
["Quiet reading room","Create a low-distraction reading space with adjustable typography, contrast and ambient atmosphere."],
["Reflection practice","Use private prompts and short rituals for journaling without turning reflection into a productivity score."],
["Soundscapes","Explore rain, wind, room tone and silence with independent volume and mute controls."]
],
[
["Physical geography","Compare tectonic plates, mountain building, river basins, deserts, coasts and glacial landforms."],
["Human geography","Connect population, migration, settlement, borders and infrastructure to the places they shape."],
["Biomes and fieldwork","Read ecosystems through climate, soils, species relationships and observable landscape patterns."]
],
[
["Visual languages","Compare composition, perspective, color, texture and symbolism across artistic movements."],
["Street and public culture","Explore murals, typography, public space, craft and the communities behind them."],
["Creative practice","Move from reference gathering to sketches, iteration, critique and a finished visual statement."]
],
[
["Game systems","Study goals, rules, feedback, difficulty curves and the balance between chance and skill."],
["Playable collection","Offer short games with clear instructions, keyboard support and restartable sessions."],
["Puzzle workshop","Turn logic, pattern recognition and spatial reasoning into progressively harder challenges."]
],
[
["Paper engineering","Explore folds, cuts, pop-ups, bookbinding and the geometry of paper structures."],
["Print and typography","Compare type anatomy, grids, ink, paper stock and the mechanics of readable pages."],
["Editorial sequence","Build a tactile publication from cover, spread, hierarchy, captions and colophon."]
],
[
["Origins of exchange","Trace barter, commodity money, coinage, paper currency and digital payment systems."],
["How markets work","Explore supply, demand, price signals, competition and the limits of simplified models."],
["Money and society","Examine inflation, banking, public finance, inequality and household trade-offs."]
],
[
["Atmospheric engine","Follow solar energy, pressure gradients, humidity and the circulation that drives weather."],
["Storm anatomy","Compare thunderstorms, tropical cyclones, fronts and severe-weather warning signals."],
["Forecast literacy","Read probability, radar, satellite imagery and uncertainty without confusing a forecast with certainty."]
],
[
["Measuring time","Compare sundials, water clocks, mechanical escapements, quartz and atomic clocks."],
["Calendars and cycles","Explore lunar phases, solar years, leap rules and the cultural history of calendars."],
["Time standards","Understand time zones, UTC, precision, synchronization and why seconds matter in technology."]
],
[
["Ships through eras","Compare hull forms, sail plans, steam propulsion, steel construction and modern vessels."],
["Navigation at sea","Explore latitude, longitude, charts, celestial fixes, radar and satellite navigation."],
["Ports and routes","Map chokepoints, trade corridors, harbor engineering and the people who work at sea."]
],
[
["Flight principles","Explore lift, drag, thrust, weight, stability and the flight envelope."],
["Aircraft evolution","Compare gliders, propellers, jet engines, airframes and modern composite structures."],
["Air transport systems","Understand airports, air traffic control, maintenance, safety and environmental trade-offs."]
],
[
["Body systems","Explore how the nervous, circulatory, respiratory, digestive and immune systems interact."],
["Mind and behavior","Study perception, memory, attention, emotion and behavior with scientific caution."],
["Human capability","Examine ergonomics, movement, sleep, learning and accessibility across different environments."]
],
[
["Microscope scale","Move from cells and tissues to bacteria, plankton, crystals and microfabricated structures."],
["Imaging methods","Compare bright-field, fluorescence, electron microscopy and the artifacts each can introduce."],
["Hidden ecosystems","Explore microbial communities, biofilms and the tiny organisms that shape larger systems."]
],
[
["Hazard mechanisms","Explain earthquakes, eruptions, floods, landslides, droughts and storms through their physical causes."],
["Exposure and vulnerability","Separate a hazard from disaster risk by examining people, infrastructure and preparedness."],
["Resilience planning","Explore early warning, evacuation design, resilient buildings and recovery after an event."]
],
[
["Landscape postcards","Pair a place with its geology, climate, ecology and distinctive built environment."],
["Travel with context","Explore local histories, respectful visitor behavior, accessibility and seasonal change."],
["Route notebook","Connect destinations through geography and transport while distinguishing fact from travel inspiration."]
],
[
["How a scene is made","Reveal the pipeline from concept, reference and blocking to modeling, lighting and final output."],
["Production systems","Compare asset naming, version control, render budgets, handoffs and quality gates."],
["Behind the interface","Expose the code, design decisions and testing that turn an idea into an experience."]
],
[
["Letter forms","Study voice, audience, structure and the small choices that make a letter feel personal."],
["The unsent archive","Explore fictional and historical letter forms while clearly labeling invented writing."],
["Writing craft","Practice scene, image, rhythm, revision and precise language through short exercises."]
],
[
["Object biography","Investigate material, manufacture, ownership, use and the traces objects leave behind."],
["Lost knowledge","Explore preservation, cataloging, provenance and the uncertainty around incomplete records."],
["Curiosity cabinet","Arrange artifacts by connection and evidence rather than treating rarity as proof of value."]
],
[
["Heat and phase","Explain conduction, convection, radiation, melting, boiling and emulsification in cooking."],
["Kitchen reactions","Explore browning, fermentation, leavening, protein changes and the role of acidity."],
["Controlled experiments","Change one ingredient or condition at a time and record the sensory result."]
],
[
["Ocean circulation","Trace surface currents, thermohaline circulation, upwelling and their climate connections."],
["Marine habitats","Compare coral reefs, kelp forests, estuaries, polar seas and deep-ocean communities."],
["Blue planet pressure","Explore ocean acidification, warming, plastic pollution and evidence-led conservation."]
],
[
["Plant diversity","Compare roots, stems, leaves, flowers, seeds, ferns, mosses and major plant lineages."],
["Animal adaptations","Explore locomotion, camouflage, feeding strategies, sensory systems and life cycles."],
["Ecosystem relationships","Connect fungi, microbes, pollinators, predators, decomposers and habitat health."]
],
[
["Mineral structure","Read crystal systems, lattice arrangements, cleavage, fracture and hardness."],
["Formation environments","Compare igneous, sedimentary and metamorphic processes that create minerals."],
["Rocks and resources","Connect mineral properties to soils, construction, technology and responsible extraction."]
],
[
["Climate patterns","Separate weather from climate and examine averages, variability and extremes."],
["Earth energy balance","Explore greenhouse gases, albedo, oceans, aerosols and feedback mechanisms."],
["Regional change","Compare observed trends, projections, adaptation options and uncertainty by region."]
],
[
["Archaeological method","Move from survey and excavation to stratigraphy, dating, conservation and interpretation."],
["Cities and states","Compare urban planning, agriculture, writing, trade and political organization."],
["Artifacts in context","Read objects through material, location, makers, use and the limits of surviving evidence."]
],
[
["Language families","Map shared ancestry, contact, borrowing and the limits of language-family trees."],
["Writing systems","Compare alphabets, abjads, syllabaries, logographies and mixed scripts."],
["Languages today","Explore multilingualism, language shift, revitalization and the communities sustaining speech."]
],
[
["Traditions in context","Explore festivals, rituals, craft and cuisine through the communities that practice them."],
["Cultural exchange","Trace migration, trade, translation and hybrid forms without flattening local differences."],
["Living heritage","Examine preservation, adaptation, consent and the role of cultural custodians."]
],
[
["Structural systems","Compare arches, vaults, trusses, frames, shells and the forces they carry."],
["Materials and climate","Connect stone, timber, brick, steel, concrete and passive design to place."],
["Cities and public space","Explore housing, streets, monuments, accessibility and the social life of buildings."]
],
[
["Mobility networks","Compare road, rail, air, maritime and active-transport systems as connected networks."],
["Vehicles and energy","Explore propulsion, efficiency, battery systems, fuels and lifecycle impacts."],
["Future movement","Study autonomous systems, high-speed rail, logistics and equitable access."]
],
[
["Fossil and genetic clues","Combine hominin fossils, ancient DNA, tools and environmental records."],
["Migration routes","Explore changing coastlines, corridors, climate windows and competing migration hypotheses."],
["Human variation","Explain shared ancestry, adaptation and population history without simplistic racial categories."]
],
[
["Chronology and evidence","Build timelines from archaeology, documents, environmental records and material culture."],
["Connected regions","Compare developments across Africa, Asia, Europe, the Americas and Oceania."],
["Turning points","Study exchange, conflict, innovation and environmental change with multiple perspectives."]
],
[
["Machine learning map","Compare supervised, unsupervised and reinforcement learning through their data and objectives."],
["Models and limitations","Explore training, evaluation, bias, hallucination, privacy and robustness."],
["Human-centered AI","Examine oversight, transparency, safety and the social consequences of deployment."]
],
[
["Urban metabolism","Model how a city uses land, energy, water, food, materials and information."],
["Street-scale design","Explore mixed-use neighborhoods, transit, shade, public space and universal access."],
["Future scenarios","Compare resilient-city choices while separating plausible engineering from speculation."]
],
[
["Computing foundations","Trace transistors, processors, memory, networks, operating systems and cloud infrastructure."],
["Materials and interfaces","Explore semiconductors, sensors, displays, robotics and human-computer interaction."],
["Technology trade-offs","Compare capability, cost, energy use, repairability, privacy and accessibility."]
],
[
["Quantum experiments","Explore interference, measurement, entanglement and the experiments that test quantum theory."],
["Mathematical states","Introduce probability amplitudes, operators and uncertainty with visual explanations."],
["Quantum technologies","Compare sensing, communication and computing while distinguishing prototypes from practical systems."]
],
[
["Fusion fundamentals","Explain plasma, magnetic confinement, inertial confinement and fusion fuel cycles."],
["Reactor engineering","Explore magnets, blankets, heat extraction, materials and neutron damage."],
["Energy reality check","Compare scientific milestones, engineering hurdles, costs and deployment timelines."]
],
[
["Cellular machinery","Explore membranes, organelles, metabolism, signaling and the organization of living cells."],
["Genetic systems","Compare DNA, RNA, gene regulation, inheritance and genome editing."],
["Bioengineering ethics","Examine synthetic biology, biosafety, consent and responsible research boundaries."]
],
[
["Orbital mechanics","Explore orbital elements, perturbations, transfers, rendezvous and station keeping."],
["Space infrastructure","Compare satellites, stations, communications, navigation and Earth observation."],
["Debris and stewardship","Study collision risk, end-of-life disposal, traffic coordination and orbital sustainability."]
],
[
["Finding exoplanets","Compare transit, radial velocity, direct imaging, microlensing and astrometry."],
["Planet characterization","Explore atmospheres, mass, radius, temperature and the limits of remote inference."],
["Worlds beyond the Sun","Compare rocky planets, hot giants, ocean-world candidates and habitable-zone caveats."]
],
[
["Stellar energy limits","Explore stellar structure, luminosity, radiation pressure and available energy."],
["Megastructure hypotheses","Examine Dyson swarms and other speculative concepts as testable thought experiments."],
["Search signatures","Consider infrared excess, transit anomalies and natural explanations before extraordinary claims."]
],
[
["Interstellar distances","Compare light-years, travel times, propulsion concepts and energy constraints."],
["Civilization scenarios","Explore settlement, communication, governance and long-term survival as open questions."],
["Evidence and uncertainty","Separate known astrophysics, plausible engineering and imaginative speculation."]
],
[
["Design library","Organize typography, color, layout, accessibility and component references with source attribution."],
["Effects and 3D workshop","Compare shader, post-processing, camera, lighting and asset workflows before integration."],
["Verification pipeline","Track compatibility, license, cost, bundle impact, tests and the exact NEON module using each resource."]
],
[
["Visual sequence","Build a clear beginning, visual hierarchy, progression and ending for an idea."],
["Image and type","Pair composition, typography, contrast and motion to guide attention."],
["Story testing","Check whether viewers can identify the message, sequence and intended emotional register."]
],
[
["Sound physics","Explore frequency, amplitude, timbre, resonance, harmonics and spatial perception."],
["Musical systems","Compare rhythm, scales, tuning, instruments and musical traditions across cultures."],
["Listening archive","Build accessible listening notes with captions, transcripts and adjustable playback."]
],
[
["Light and pigment","Compare additive light, subtractive pigments, spectral reflectance and mixing behavior."],
["Color perception","Explore adaptation, contrast, color constancy and individual variation in perception."],
["Digital color","Understand RGB, HSL, gamut, profiles, contrast ratios and color accessibility."]
],
[
["Mechanisms around us","Disassemble the principles behind hinges, pumps, gears, fasteners and everyday tools."],
["Energy and efficiency","Trace losses, friction, heat, leverage and the trade-offs in practical designs."],
["Design for repair","Explore durability, modularity, material choice, maintenance and safe end-of-life."]
],
[
["Logic and deduction","Practice constraints, implication, elimination and proof through compact puzzles."],
["Spatial reasoning","Explore rotations, nets, tilings, symmetry and three-dimensional visualization."],
["Strategy and feedback","Use hints, difficulty progression and clear explanations to teach the reasoning, not just the answer."]
]
];
export const chapters=entries.map((e,i)=>({id:i+1,num:String(i+1).padStart(2,'0'),title:e[0],category:e[1],eyebrow:String(i+1).padStart(2,'0')+' / '+e[1].toUpperCase(),subtitle:e[2],body:e[2],accent:colors[i%colors.length],art:art[i%art.length],sections:fieldwork[i]}));
export const REQUIREMENT_COUNT=55;
if(chapters.length!==REQUIREMENT_COUNT)throw new Error("NEON TRINER must contain exactly 55 worlds.");
if(fieldwork.length!==REQUIREMENT_COUNT||chapters.some(ch=>ch.sections.length!==3||new Set(ch.sections.map(section=>section[0])).size!==3))throw new Error("Every NEON TRINER world must have three distinct field guides.");
