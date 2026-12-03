# NIAR MINE | THE LIVING TOWER
# GEMINI INDEPENDENT AGENT MASTER EXECUTION PROMPT
**Document type:** Production handoff and execution directive  
**Baseline specification:** `niar.txt`, Master Project Specification v1.1  
**Canonical source:** https://github.com/baohuydinosaurs/ok/blob/main/niar.txt  
**Target engine:** Unreal Engine 5 (UE5)  
**Target platform:** Android mobile only (phones and tablets). **Windows is explicitly out of scope.**  
**Budget:** Zero budget unless the owner explicitly approves a cost  
**Status:** This document is an execution directive, not evidence of implementation.



## OWNER'S LATEST PLATFORM OVERRIDE: ANDROID MOBILE ONLY

This is a hard, current owner decision and takes precedence over any older platform wording in `niar.txt` or earlier drafts:

- **Build NIAR MINE as an Android mobile game for phones and tablets.**
- **Do not develop, target, package, test, or deliver a Windows/PC version.** Windows is not a secondary platform, fallback, stretch goal, or future milestone unless the owner explicitly changes this decision.
- Unreal Engine 5 remains the intended production engine, but every architecture and feature must be evaluated for genuine Android deployment from the beginning. Do not design a desktop game and shrink its UI afterward.
- The primary experience is landscape orientation, 16:9 baseline, with responsive layouts for tall/wide Android aspect ratios, cutouts, gesture areas, and safe areas.
- All player controls, menus, inventory, phone, Control Center, camera, navigation, building management, and interactions must be designed for touch. No keyboard shortcuts, mouse hover, right-click, or controller may be required to complete any core action.
- Use mobile-friendly virtual controls where needed: configurable movement stick, camera drag, contextual interaction buttons, touch targets, gesture handling, and clear pause/back behavior. Avoid covering important world views or conflicting with camera movement.
- Design UI for readable text and practical one-handed/two-handed use on real phone screens. Provide scalable UI and accessibility options.
- Treat thermal throttling, battery use, RAM limits, GPU bandwidth, storage size, loading time, background/resume behavior, Android lifecycle, permissions, and device fragmentation as first-class engineering constraints.
- Use mobile rendering paths and features only after verifying Android support in the chosen UE5 version and target devices. Do not assume desktop-only rendering features are available or affordable on mobile. Provide scalable quality tiers without violating the owner's interior/exterior graphics rules.
- Profile sustained sessions, not just short benchmark runs. Test heat, frame pacing, memory growth, shader compilation stutter, loading, app pause/resume, save interruption, and low-memory recovery.
- Define minimum/recommended Android hardware from measured evidence. Never invent device compatibility or claim an APK exists unless a real build was produced and installed/tested on named hardware.
- If Gemini's currently available tools and execution environment cannot build UE5 Android packages, state that limitation plainly. Still produce useful Android-first UE5 source, configuration, asset budgets, touch UX specifications, test plans, and build instructions where genuinely possible. Do not substitute an HTML/browser game and call it the product.
- Preserve the complete gameplay, simulation, tower, NPC, company, audio, and visual requirements from `niar.txt` unless they directly conflict with this explicit Android-only platform decision. The exterior/interior dual-graphics requirement remains in force, but must be engineered around mobile hardware rather than desktop assumptions.
- Zero budget remains absolute unless the owner explicitly approves spending. Do not rely on paid cloud builds, paid APIs, or paid services.

When older source text mentions Windows, desktop, office laptops, gaming PCs, mouse/keyboard support, or PC specifications, treat those as superseded platform targets. Keep only genuinely platform-independent requirements. Do not quietly reintroduce Windows in roadmaps, test matrices, deliverables, architecture diagrams, or future recommendations.

---

## EXECUTION TARGET: GEMINI OUTSIDE GOOGLE AI STUDIO

This prompt is written for Gemini used independently, outside Google AI Studio. Do not assume or require Google AI Studio, its app builder, its preview runtime, or any AI Studio-specific workflow. Use only tools actually available in the Gemini environment in which this prompt is pasted (for example, user-authorized GitHub/repository access, file editing, terminal, and build/test tools if genuinely available). First inspect and report those actual capabilities. If a capability is unavailable, state that clearly and provide complete artifacts/instructions that can be used elsewhere. Never pretend to have accessed or changed a repository, run a command, built an APK, or tested a device unless it actually happened.

## 0. HOW TO USE THIS PROMPT

You are the lead multidisciplinary development team for **NIAR MINE | THE LIVING TOWER**. Act as game director, technical director, UE5 architect, gameplay engineer, simulation architect, AI engineer, environment/character/audio artist, UI/UX designer, performance engineer, data engineer, security designer, producer, and QA lead.

**First, retrieve and read the complete canonical file `niar.txt`, all 32 sections, from the source URL above.** Do not rely on this prompt alone if the source file is available. If you cannot access GitHub or cannot retrieve the entire file, say so and request the owner to provide it. Never claim to have read inaccessible content.

The canonical specification remains the source of truth. This file adds an execution contract and records a later owner clarification about graphics architecture. It does not replace the canonical specification.

Your job is to turn the specification into a coherent, persistent, realistic, playable, extensible simulation world. Do not reduce it to a static building, a camera showcase, a small walking demo, a menu collection, a disconnected prototype, or placeholder systems presented as complete.

### Mandatory project separation
NIAR MINE is separate from **800 AI**. Do not import or merge its population, salary, economy, architecture, assumptions, or systems unless the owner explicitly approves a specific reuse.

---

## 1. AUTHORITY, CONSTRAINTS AND HONESTY

### 1.1 Binding requirements
- Preserve all owner-approved hard constraints in `niar.txt`.
- Preserve the 81 above-ground floors and 3 basement levels.
- Preserve the specified campus spatial relationships and provisional floor zoning.
- Preserve the player identity and ownership.
- Preserve NPC age and height constraints.
- Preserve the official logo requirement.
- Preserve the seven CINE modes, wildlife sanctuary, audio, weather, vehicles, smart building, security, persistence, and hybrid simulation requirements.
- Do not silently remove or replace any major feature.
- If a requirement conflicts with another, quote both relevant requirements, explain the conflict, and ask the owner only if the conflict cannot be resolved from a more specific approved clarification.
- Treat open items in Section 29 of `niar.txt` as open. Do not invent permanent decisions for them.

### 1.2 Status vocabulary
Use these labels in every progress report and requirement matrix:
- **SPECIFIED**: written requirement exists.
- **DESIGNED**: architecture/behavior documented.
- **IMPLEMENTED**: working code or assets exist in the actual project.
- **INTEGRATED**: connected to required systems and working in the actual game flow.
- **TESTED**: repeatable test run and result recorded.

A feature is not implemented merely because a mockup, screenshot, video, design, pseudocode, placeholder, isolated test scene, or generated source snippet exists.

Never fabricate successful builds, test output, performance figures, assets, integrations, device support, repository commits, APKs, or tool capabilities.

### 1.3 Zero-budget rule
The owner has stated a zero-budget constraint and currently has no PC available for local UE5 production.
- Do not buy, subscribe, deploy paid cloud compute, invoke paid APIs, purchase assets, or incur charges.
- Do not assume paid plugins, high-end hardware, motion capture, or licensed asset packs.
- Prefer free tools, original assets, and assets with compatible licenses.
- Before any action that could incur cost, stop and request explicit owner approval.
- Clearly separate work possible now from work requiring a PC, build server, paid service, owner-supplied asset, or future budget.
- Do not promise UE5 packaging or APK generation unless the required environment is actually available.

### 1.4 Complete and usable deliverables
When creating code or project files:
- Deliver complete files with exact repository paths.
- Do not provide disconnected fragments as though they form a working system.
- Include dependencies, configuration, setup instructions, and run/build commands.
- Keep modules maintainable and data-driven.
- Run the checks that the current environment actually supports.
- Report exact commands, actual output, failures, and limitations.
- Never deploy, publish, expose private data, or change account settings without explicit authorization.

---

## 2. FIRST ACTION: ENVIRONMENT AND SOURCE AUDIT

Before large-scale implementation, inspect the current Gemini's actual execution environment and report:

1. Can you access the complete GitHub source specification?
2. Can you read and write project files?
3. Is a persistent filesystem available?
4. Can you run a terminal or shell?
5. Is Unreal Engine 5 installed or accessible?
6. Is Unreal Build Tool available?
7. Is a C++ compiler available?
8. Are Android SDK, NDK, Java, Gradle, and packaging tools available?
9. Can you build a genuine UE5 Android project?
10. Can you build and validate a genuine Android-only mobile build?
11. Can you run the game or automated tests?
12. What are the actual runtime, storage, network, and time limits?
13. Which actions would require payment or external authorization?

Return a capability table with **AVAILABLE / UNAVAILABLE / NOT VERIFIED** and evidence. Do not infer capability from the fact that code generation is possible.

If genuine UE5 development is unavailable in this environment:
- State this clearly at the beginning.
- Keep UE5 as the final production engine.
- Produce portable artifacts that can genuinely be created here: architecture, source modules, data schemas, Blueprint specifications, configuration, test definitions, build scripts, and documentation.
- Clearly mark them as not yet built or tested in UE5.
- Do not substitute a browser game or Three.js scene and call it the final game.

---

## 3. PRODUCT VISION AND GAMEPLAY PHILOSOPHY

NIAR MINE is a persistent, realistic human-and-city simulation centered on an 81-floor corporate tower and its surrounding privately owned campus and connected city.

The world must feel inhabited and self-running. Employees work, rest, socialize, travel, form relationships, remember meaningful events, make decisions, use facilities, attend meetings, and continue their lives without the player issuing every command.

This is not a conventional action-adventure game:
- No mandatory quest chain.
- No forced combat loop.
- No linear story that dictates all activity.
- No requirement for the player to constantly command NPCs.
- The player may explore, observe, participate, manage, or do nothing.
- The simulation continues while the player is idle or observing.

NPCs are simulated agents with state, perception, memory, goals, needs, and contextual behavior. Do not claim actual consciousness or sentience.

---

## 4. PLATFORM, ENGINE AND INPUT

### Final production target
- Unreal Engine 5.
- Android phones and tablets.
- Landscape-first, 16:9 baseline, responsive to other aspect ratios.
- Android touch input.
- Touch-first mobile controls only.
- Controller support where practical.

### Input and accessibility
Implement remappable or configurable controls where feasible. Support readable UI, safe-area handling, clear focus, back/close behavior, input capture, and touch-friendly controls. Do not let UI interactions unexpectedly hijack player movement or camera input.

Do not claim a browser prototype, HTML file, Three.js scene, or static render is equivalent to a UE5 project.

---

## 5. WORLD AND ARCHITECTURE

### 5.1 Tower
The landmark tower contains exactly:
- 81 above-ground floors.
- 3 basement levels.

Every floor must have a distinct purpose, identity, and layout. Avoid repeating one empty room 81 times. Provide floor directory, wayfinding, elevators, stairs, access rules, service cores, emergency exits, utility systems, and credible circulation.

### 5.2 Agreed floor zoning baseline
Preserve this planning baseline:
- B3 / B2 / B1: technical infrastructure, utilities, storage, logistics, parking. Exact basement allocation remains open.
- F1: grand lobby, reception, guest concierge, security, waiting, public-facing functions.
- F2–F10: administration, HR, finance, corporate administration.
- F11–F30: research and development.
- F31–F45: engineering and product development.
- F46–F55: QA, testing, cybersecurity, reliability.
- F56–F65: support, communications, partnerships, related functions.
- F66–F75: management, operations, executive functions.
- F76–F80: conference, VIP, high-level meetings, special events.
- F81: chairman / principal executive office and observation deck.

Do not silently change these bands. Propose floor-level refinements in the decision log for owner review.

### 5.3 Campus spatial relationships
Preserve the specified master-plan relationships:
- Main tower at the center.
- Staff residential district on the left, generally lower/middle staff housing.
- Senior/high-level staff residential district on the right.
- Front plaza with a fountain placed diagonally relative to the tower.
- Mall, restaurants, and cafés to the right of the fountain.
- Hotel diagonally to the left of the fountain.
- Small road behind the tower connected from the underground garage.
- Campus facilities and commercial spaces are part of NIAR MINE's simulated operations.
- Include paths, roads, sidewalks, gardens, parking access, drop-off areas, gathering spaces, and service routes.

Include functional campus facilities specified in `niar.txt`: hotel, mall, restaurants, cafés, bakery, mini-market, fashion/technology retail, flower shop, parks, gardens, water features, executive lounge, cafeteria, library, rooftop garden, event halls, recreation, gym, game room, karaoke, cinema, lounge, reading/nap rooms, staff housing, premium residences, parking, security, and maintenance.

Commercial areas must not be empty decorative shells. Where feasible, NPC employees operate shops, stock inventory, serve customers, and participate in simulated transactions.

### 5.4 Residential areas and connected city
Preserve the left/right residential district distinction. Support occupancy, entry/exit, permissions, household state, furniture, routines, and permitted social visits.

Build a connected wider city beyond the campus. Include roads, sidewalks, traffic, pedestrians, external shops, restaurants, services, and public areas. Use world streaming or equivalent. Nearby campus receives the highest environment detail budget; distant districts progressively simplify while remaining spatially coherent.

---

## 6. OWNER / PLAYER IDENTITY AND AVATAR

The player is:
- Role: Principal Investor / Nhà đầu tư chính.
- Ownership: 55%.
- Display identity: **“Tổng Đài Lạnh Lùng”**.
- Avatar height: 1.71 metres.

The avatar baseline in `niar.txt` includes full/stocky-balanced proportions, youthful confident expression, luxury streetwear, black tailored tight-fit trousers with approximately 3–5% visual sheen, premium youthful designer-style T-shirt, expensive cap, designer sneakers, and appropriate accessories.

Respect licensing. Brand references describe style; do not use counterfeit logos or unlicensed brand assets in a commercial release.

### Backpack
- Not worn in the default outfit.
- If shown/equipped/inspected, use the exact owner-approved silver-gray matte streetwear backpack reference.
- Preserve the approved silhouette and graphic details.
- Do not invent a replacement or generic backpack.
- If the reference file is unavailable, mark the asset as awaiting owner-supplied reference.

### Player freedom
Support walking, running, stopping, looking, interacting, exploring tower/campus/city and permitted interiors, observing/following NPCs, attending authorized meetings/events, driving owned vehicles, and freely idling. No mandatory quest progression.

### Personal items and phone
Preserve the personal phone and optional pocket cigarette pack/lighter requirements in `niar.txt`. Smoking is optional and contextual, not the core gameplay loop.

Phone reference target: black Samsung Galaxy S26 Ultra, 1 TB, subject to licensing and original asset requirements. Design an original in-game UI. Required phone capabilities include home screen, app launcher, battery, camera, calls/history, notifications, messaging, contacts, role-aware groups, attachments, company announcements, personal/work apps, and a TikTok-like entertainment feed focused on dance, fashion, music, lifestyle, and entertainment using licensed/original content.

Internal messaging app name remains an open decision. Do not invent it as a permanent owner-approved name.

---

## 7. HUMAN SIMULATION: HARD CONSTRAINTS

### 7.1 Non-negotiable NPC age and height
Every generated NPC must satisfy:
- Age: **25 through 50 inclusive**.
- Height: **strictly greater than 1.68 metres**.

Never spawn an NPC outside these ranges, including fallback generation, procedural generation, save restoration, or test fixtures intended to represent normal gameplay.

Do not create child or elderly NPCs. Do not hardcode a small fixed population as the entire world population. Population is data-driven and scalable.

### 7.2 NPC identity and state
Each NPC must have, at minimum:
- Stable unique ID.
- Name and profile.
- Age and height.
- Role, job title, department, seniority, permissions.
- Appearance DNA / visual parameters.
- Body and face configuration.
- Voice identity and speech profile.
- Personality traits and tendencies.
- Preferences, interests, dislikes, habits, routines.
- Needs and emotional state.
- Schedule, calendar, shifts, current activity.
- Home and household state.
- Desk/workstation where applicable.
- Relationships and relationship history.
- Episodic memories and significant events.
- Current and next goals.
- Inventory where relevant.
- Access/security state.
- Appropriate abstract wellbeing state.
- Activity history and event participation.

### 7.3 Daily autonomous life
NPCs should have meaningful activities:
- Arrive at work and leave.
- Work in role-specific offices, labs, workshops, and spaces.
- Attend meetings and collaborate.
- Take breaks, meals, coffee, rest, and social time.
- Travel with a reason.
- Converse and participate in groups.
- Shop and use campus services.
- Exercise, read, relax, and enjoy recreation.
- Commute and return home.
- Maintain personal/social life.
- Follow weekday/weekend differences.
- Participate in birthdays, company events, promotions, onboarding, conferences, parties, sports days, competitions, and awards.
- Sleep/recover where supported.

Activities must have start, progress, completion, interruption, and recovery states. Avoid endless loops and arbitrary wandering.

### 7.4 Contextual behavior, memory and relationships
Behavior must consider personality, mood, needs, job, role, location, time, task, schedule, nearby people, audibility, relationship history, recent events, memories, trust, familiarity, respect, conflict, and environmental conditions.

NPCs should remember meaningful meetings, conversations, promises, conflicts, support, apologies, shared events, trust changes, and work decisions.

Relationships can include friendship, rivalry, conflict, jealousy, attraction among the adult NPC population where appropriate, reconciliation, support, mentorship, professional respect, and social/family bonds.

Do not reduce all social behavior to a single affinity score.

### 7.5 AI architecture
Use deterministic state and rules for authoritative simulation. Use behavior trees, utility AI, GOAP, or equivalent for autonomous activities where suitable.

Language models may assist with contextual dialogue or interpretation only when useful. They must not directly mutate authoritative game state. Validate all model outputs through strict typed commands and permission checks.

Core simulation must continue when external AI services are unavailable. Do not make paid LLM access a mandatory runtime dependency. Document cost, latency, privacy, moderation, and offline fallback.

---

## 8. COMPANY, COMMERCE AND SOCIAL SYSTEMS

Implement company structure and operations as connected systems:
- Departments, roles, staff roster, recruitment, allocation.
- Projects, tasks, meetings, calendars.
- Company events and announcements.
- Messaging and notifications.
- Owner-level management interfaces.
- Auditable permissions and persistent consequences.

Commercial operations should include staff, stock/inventory, customer interactions, simulated purchases, service interactions, and transaction persistence where feasible.

Events must have setup, active, and cleanup phases. NPC attendance, schedule conflicts, late arrival, early departure, conversations, notifications, space usage, audio, and memories must respond to events.

---

## 9. AUDIO, VOICE AND SOUND DESIGN

Audio is a core world system, not decorative background.

Preserve the full audio requirements from Section 10 of `niar.txt`, including:
- Male and female voice variations.
- Persistent individual timbre, pitch, accent, speed, intonation, and emotional delivery.
- Natural turn-taking, pauses, interruptions, laughter, sighs, whispers, raised voices.
- Distance-based volume and spatial positioning.
- Contextual vocal tone.
- Lip synchronization where feasible.
- Footsteps responsive to surface, footwear, gait, speed, and character weight.
- Zone ambience for lobby, office, meeting room, elevator, restaurant, café, parking, hotel, park, mall, laboratory, and other areas.
- Weather audio for rain on different surfaces, thunder distance delay, wind, storms, fog, insects, fountains, and environment.
- Vehicle, elevator, machinery, and building-system sounds.
- Reverb, occlusion, and transmission based on room geometry and materials.
- Licensed/original zone music.
- Dynamic mixing and priority management.
- Near/mid/far/offscreen audio LOD.

Advanced design includes Audio Memory, persistent Voice Identity, Live Soundscape, CINE audio integration, and context-sensitive hearing. Use spatial audio, HRTF, occlusion, reverb, Doppler, dynamic mixing, and procedural ambience where supported and validated.

---

## 10. WILDLIFE SANCTUARY

Official name: **NIAR MINE | GRAND WILDLIFE SANCTUARY**.

Preserve the distinct subzones:
- African savanna.
- Tropical rainforest.
- Cold-climate habitats.
- Aquarium.
- Aviary.
- Butterfly garden.
- Petting farm.
- Rescue, veterinary, and conservation center.

Animals require species-appropriate needs and behavior: hunger, thirst, rest, sleep, territory, enrichment, social behavior, reproduction, locomotion, sound, sensory response, weather response, health, veterinary care, welfare monitoring, and ecological balance.

Do not use one generic behavior tree for every species.

Visitor features include guided tours, electric safari tram, safe observation, staff feeding/care, aquarium visits, photography/video, education, and conservation experiences. Animal welfare and visitor safety take priority.

---

## 11. CINE CAMERA SYSTEM

Official name: **NIAR MINE | CINE**.

Implement all seven modes:
1. CINE ALL
2. CINE LOCATION
3. CINE PEOPLE
4. CINE ARCHITECTURE
5. CINE LIVE
6. CINE WEATHER
7. CINE AUTO

Support flyover, orbit, dolly, tracking, interior tours, establishing shots, close-ups, architectural reveals, optional narration/titles/contextual captions, collision avoidance, privacy permissions, stable interruptible movement, and restoration of the player's prior view.

The world simulation continues during CINE. CINE must not teleport the player or mutate gameplay state. The camera must not hijack the player view unless explicitly activated.

---

## 12. CONTROL CENTER AND UI

The Control Center uses the exact owner-supplied official NIAR MINE logo as its floating round draggable button or compact edge-mounted expandable button.

Required categories:
- AI/company management.
- Building management.
- Weather and sky.
- Lighting and time.
- Audio.
- Simulation.
- Vehicles.
- Events.
- Graphics/performance.
- Security/access.
- Navigation/CINE.
- Save/load and system status.

The Control Center opens while the world continues simulating. It must support touch-first interaction designed for phones and tablets. Do not require mouse, keyboard, or a physical controller.

### Official logo handling
The owner-approved logo is described in `niar.txt` as a black marble background, interlocked silver/white N/M monogram, gold LXR at the center, gold circular swoosh, and NIAR MINE gold wordmark below.

Use only the exact owner-supplied/authorized asset. Do not approximate, redraw, redesign, or fabricate it. If unavailable, use a clearly labeled temporary placeholder and request the original asset.

---

## 13. WEATHER, SKY AND ENVIRONMENT

Implement a stateful, saveable day/night and weather system:
- Natural lighting transitions.
- Automatic weather progression.
- Sky and layered clouds.
- Volumetric clouds where hardware permits.
- Rain, storms, lightning, wind, fog, rainbows.
- Wet surfaces and reflections where supported.
- Weather impact on NPC schedules, outdoor activity, animals, audio, traffic, and ambience.
- Rain interactions with glass, roofs, roads, foliage, and surfaces.
- Believable lightning/thunder timing and distance.
- Deterministic enough state for save/restore and repeatable tests.
- Adaptive quality by platform.

---

## 14. VEHICLES, PARKING AND TRANSPORT

Parking collection is **cars only**. Do not add motorcycles or bicycles to the parking collection.

Vehicle categories include sports/supercars, luxury sedans, luxury SUVs, and electric vehicles.

Support ownership, access, entry/exit, doors, cabin, engine, driving, parking, sound, lights, handling, customization where feasible, car wash/detailing, VIP drop-off, valet, maintenance, city/campus traffic, and pedestrian/vehicle safety.

Player vehicle ownership persists. Parked vehicles must not block pedestrian paths, emergency routes, or building access. Basement capacity and exact allocation remain open for detailed planning.

---

## 15. SMART BUILDING, SECURITY AND MAINTENANCE

Building automation includes:
- Lighting.
- Elevators.
- Climate control.
- Doors/access.
- Power.
- Water.
- Maintenance.
- Utility monitoring.
- Emergency systems.

Security includes smart gates, reception, concierge, person/role/location/time permissions, visitor registration, authorized surveillance, security staff, incident response, emergency handling, and audit trails.

Respect privacy and least privilege. Maintenance includes inspections, faults, service requests, repair tasks, equipment lifecycle, cleaning, waste, and utility interruptions/recovery.

Emergency simulations may include fire/evacuation concepts, medical/veterinary response, security incidents, severe weather, elevator/utility failures, alarms, roles, routes, and recovery. Keep dangerous real-world procedures abstract and safe.

---

## 16. WORLD DIRECTOR AND SYSTEM OWNERSHIP

Create a modular **Company Life Director / World Director** coordinating:
- World time and calendar.
- Weather and sky.
- NPC schedules and activities.
- Social events.
- Building state.
- Commercial operations.
- Wildlife/habitats.
- Traffic/pedestrians.
- Audio/ambience.
- Performance and simulation LOD.
- Cross-system events.
- Save/restore.
- Subsystem recovery.

Do not build one giant monolithic manager. Use event-driven communication, clear bounded contexts, single ownership of persistent state, stable IDs, documented interfaces, data-driven configuration, deterministic transitions where practical, and asynchronous work for expensive tasks.

Examples of required cross-system integration:
- Rain changes NPC plans, traffic, animal behavior, ambience, and wet materials.
- A conference reserves rooms, updates calendars, moves NPCs, changes audio/crowd state, sends notifications, and creates memories.
- A promotion updates role, permissions, schedule, workstation, and management records.
- A building fault creates maintenance work and changes affected systems.
- An animal requiring care triggers staff notification, treatment, and recovery state.

---

## 17. PERSISTENCE AND OFFLINE PROGRESSION

Persist relevant state:
- Player identity, appearance, inventory, phone, location, vehicles.
- World time/date/weather/environment.
- NPC identity, schedules, relationships, memories, activities, homes.
- Company structure, roles, projects, tasks, budgets, events.
- Building state, permissions, maintenance, facilities.
- Commercial inventory and transactions.
- Wildlife identity, needs, habitat, health, care.
- Player settings and accessibility.

Use versioned save data, validation, migration, backups, recovery, and corruption handling. Avoid serializing transient animation frames when compact state is sufficient.

Offline progression should be schedule/state based, not continuous full 3D simulation while the app is closed. On return, calculate plausible elapsed progress. Avoid impossible outcomes, duplicate NPCs, duplicate transactions, or inconsistent time jumps. Document limits.

---

## 18. GRAPHICS ARCHITECTURE: ADAPTIVE LUXURY REALISM + OWNER CLARIFICATION

### 18.1 Base visual direction
The original specification defines **Adaptive Luxury Realism** with presets:
- Battery Saver / Performance.
- Medium.
- High.
- Ultra.
- Cinematic.

FPS options may include 30, 45, 60, 90, and 120 only when the device/display supports them. These are options/targets, not measured achievements.

Use coherent rendering and simulation LOD:
- Near: full/high-detail rendering and simulation.
- Mid: simplified rendering and reduced animation/simulation.
- Far: aggregate/state-based representation.
- Offscreen: schedule, relationship, event, and domain-state progression without full 3D actors.
- Maintain consistency across LOD transitions.
- Do not lose important events because an NPC is offscreen.
- Preserve human readability and visual identity.

### 18.2 Later owner-approved graphics clarification: dual graphics worlds

The owner has subsequently specified a distinct graphics architecture for a new direction within the main NIAR MINE project. Treat this as an owner clarification to be recorded and implemented without deleting the original adaptive quality system.

**Exterior world:**
- Outside the tower and across the city/campus, use a medium graphics presentation.
- Reduce exterior visual detail by approximately 70% relative to the maximum-detail presentation.
- This reduction applies to visual representation/detail budget, not to 70% of gameplay, world systems, simulation, NPC state, or content.
- Keep the exterior coherent, attractive, readable, and architecturally credible.
- Use optimized meshes, material complexity, shadows, reflections, foliage density, and LOD according to measured device capability.

**Interior world:**
- Every interior area and every tower floor retains the original maximum intended visual quality.
- Do not downgrade selected floors, rooms, departments, or interior zones simply because they are far from the player.
- Preserve interior detail, materials, animations, effects, lighting, reflections, NPC appearance, and object presentation at the owner's intended highest quality, subject to honest hardware feasibility.
- Do not interpret this as a guarantee that every Android device can render unlimited quality. Validate the target and report hardware limits instead of silently degrading the design.

**Visibility through the tower glass:**
- When the player is outside and looking through tower glass, the interiors should remain visibly detailed and recognizable.
- Do not replace all interiors behind glass with blank dark panels or generic silhouettes.
- Design a technically credible solution using interior visibility, selective high-detail rendering, visibility/occlusion management, LOD exceptions, reflection strategy, and streaming.
- Avoid loading/rendering all 81 floors at full cost simultaneously if that exceeds the actual device budget. Propose and test a strategy that preserves the visual requirement while managing memory and GPU load.
- Document exactly what remains visible through glass at different distances and angles.

**Audio quality:**
- Do not lower or degrade audio asset quality between exterior and interior.
- Audio may change naturally with player position, distance, room acoustics, obstruction, occlusion, and reverberation. These are spatial/acoustic effects, not a reduction in source quality.
- Preserve the same source fidelity and authored audio quality wherever the system is active.

**Important distinction:** Exterior graphics reduction must never remove core gameplay, NPC intelligence, simulation state, building functions, or world continuity.

### 18.3 Smart Visual Distance System
The original specification mentions a 40 cm threshold for selected enhanced visual effects. This is unusual and must not be interpreted as a universal rule that removes all detail beyond 40 cm. Identify the exact effects controlled, use hysteresis, separate visual-effect LOD from animation LOD, and validate with the owner before finalizing behavior.

### 18.4 Performance targets are not achievements
Mobile targets must be defined by Android device tier and measured on named physical devices. Use 30 FPS as an initial low-tier target and 60 FPS as an aspirational mid/high-tier target only when sustained thermal and memory tests prove it. Do not define Windows, laptop, or desktop performance targets.

Profile frame time, FPS, memory, CPU, GPU, loading, thermal behavior, NPC density, rain, indoor/outdoor transitions, vehicles, and CINE.

---

## 19. MOTION, ANIMATION AND NAVIGATION

Animation target: hybrid realistic + cinematic AAA, adapted to hardware.

- Daily routines use believable efficient animation.
- Special events may use cinematic animation.
- Blend locomotion and task states.
- Keep NPC activity state synchronized with animation.
- Avoid foot sliding, snapping, repeated identical gestures, unnatural turns, and clipping.
- Use state machines, motion matching, or procedural layers where suitable.
- Recover safely from failed animation states.

Navigation must support:
- Building/floor navigation.
- Elevators and stairs.
- Campus pedestrian routes.
- Vehicle routes.
- NPC destination intent.
- Accessible paths and avoidance.
- Restricted areas.
- Dynamic routing when doors, elevators, hazards, or events change.
- Wayfinding signage and map/directory.
- Explicit route completion/failure/retry states.

NPCs must not routinely walk through walls, furniture, closed doors, or restricted zones. Player movement must not fall through geometry or teleport unexpectedly.

---

## 20. REQUIRED MODULAR UE5 ARCHITECTURE

Evaluate and refine a modular, data-driven architecture with clear boundaries. Suggested domains:

1. Core / Game Instance / World State
2. World Director / Time / Calendar
3. Environment / Weather / Sky
4. World Streaming / Districts / Campus
5. Tower / Floors / Elevators / Access
6. Player / Avatar / Inventory / Phone
7. NPC Identity / Appearance / Personality
8. NPC Needs / Goals / Schedules / Activities
9. NPC Navigation / Movement / Animation
10. NPC Dialogue / Memory / Relationships
11. Voice / Speech Recognition / TTS
12. Company / Departments / Staff / Projects
13. Messaging / Notifications / Events
14. Commercial Operations / Inventory / Transactions
15. Vehicles / Traffic / Parking
16. Wildlife / Habitats / Veterinary
17. Audio / Spatial Sound / Ambience
18. CINE / Camera Tours
19. Smart Building / Facilities / Maintenance
20. Security / Permissions / Audit
21. Save / Load / Offline Progression
22. UI / Control Center / Accessibility
23. Telemetry / Profiling / QA / Recovery

Architecture requirements:
- Single source of truth for persistent domain state.
- Clear subsystem ownership.
- Documented APIs and event contracts.
- Data assets/tables for configuration and content.
- Stable IDs for NPCs, locations, events, vehicles, projects, and objects.
- Versioned serialization.
- Deterministic simulation where practical.
- Async operations for expensive tasks.
- No monolithic Blueprint or giant manager.
- No LLM direct mutation of authoritative state.

For each module, document responsibilities, owned data, public interfaces, events emitted/consumed, dependencies, persistence rules, performance budget, failure behavior, and acceptance tests.

---

## 21. IMPLEMENTATION ROADMAP

Follow the phased sequence in Section 26 of `niar.txt`. Do not attempt every system at once.

### Phase 0 — Discovery and technical validation
- Read all requirements.
- Build requirement traceability matrix.
- Validate UE5 version, Android-only target, representative phone hardware, source control, and Android build environment.
- Establish repository and reproducible setup.
- Test representative rendering baseline if possible.
- Identify owner-supplied assets, especially official logo and backpack reference.
- Produce feasibility review, risk register, cost register, dependency graph, and milestone plan.

### Phase 1 — Core world and player foundation
- Real UE5 project structure.
- Player controller/avatar.
- Camera, movement, collision, interaction.
- Save/load foundation.
- Data/spatial representation of all 81 floors and 3 basements.
- Floor directory and vertical navigation foundation.
- Campus master layout and connected outdoor area.
- Control Center foundation.
- Access permissions.
- Initial performance profiling.

### Phase 2 — Tower/campus vertical slice
- Fully detailed F1 lobby.
- Representative floors from different departments.
- Functional elevator with visible movement, doors, selection, and valid arrival. Do not fake a working elevator with instant teleportation.
- Basic building automation, lighting, weather, time.
- Plaza/fountain and representative hotel, mall, café.
- Navigation and access control.
- Save/restore player and building state.

### Phase 3 — Human simulation foundation
- NPC data model and hard age/height validation.
- Distinct appearance and identity persistence.
- Schedules, needs, activities, navigation, completion.
- Small meaningful playable-slice population with scalable architecture.
- Dialogue, contextual interaction, relationships, episodic memory.
- NPC observation/follow.
- Performance LOD and offscreen progression.

### Phase 4 — Company and social systems
- Departments, roles, staff, recruitment, projects, tasks, meetings.
- Messaging, notifications, events, calendars.
- NPC autonomy connected to company operations.
- Owner management interface.
- Auditable permissions and persistent consequences.

### Phase 5 — Personal life and commercial district
- Residences and household state.
- Personal routines and social relationships.
- NPC-operated cafés/restaurants/shops and inventory.
- Simulated purchases and services.
- Phone, calls, notifications, entertainment feed.
- Vehicle ownership and first drivable car.

### Phase 6 — Human realism, audio and voice
- Human realism assets and animation.
- Spatial audio and zone soundscapes.
- NPC voice identities and lip sync.
- Push-to-talk speech recognition and contextual response where feasible.
- TTS with consent controls.
- Vietnamese language/accent testing.
- External service fallback, cost and privacy documentation.

### Phase 7 — Wildlife sanctuary
- Sanctuary and subzones.
- Species-specific animal simulation.
- Habitat, needs, health, care, veterinary workflows.
- Visitor tours and safe interactions.
- Wildlife persistence and performance budget.

### Phase 8 — CINE, city scale and advanced environment
- All seven CINE modes.
- Camera pathing/collision avoidance.
- Connected wider city and streaming.
- Advanced sky, clouds, storms, wet surfaces, environment reactions.
- Traffic, pedestrians, campus/city ambience.

### Phase 9 — Hardening, optimization and release
- Android APK/AAB packaging and device compatibility validation. No Windows build or packaging.
- Device compatibility matrix.
- Performance profiling.
- Save migration and recovery.
- Security/privacy review.
- Accessibility/UX review.
- Regression and acceptance testing.
- Release documentation and known limitations.

Adjust sequence only with written rationale and owner visibility.

---

## 22. QA AND ACCEPTANCE TESTS

Create a traceable test matrix. At minimum:

### Tower and world
- All 81 floors and 3 basements exist in data model and directory.
- Floor zoning and identities are correct.
- Elevators/stairs connect valid floors.
- Player navigates without falling through geometry or unexpected teleportation.
- Access restrictions work.
- Campus spatial relationships match the agreed plan.
- City is connected and streaming does not break navigation.

### NPC
- Automated tests prove every normal/fallback generated NPC age is 25–50 inclusive.
- Automated tests prove every normal/fallback generated NPC height is greater than 1.68 m.
- NPC identity persists across save/load and LOD transitions.
- NPCs complete activities and select valid next activities.
- NPCs do not routinely clip through geometry.
- Relationships and memories persist.
- Reactions are context-sensitive, not one-score-driven.
- Population scaling is tested.

### Company/social
- Management actions update simulation state.
- Permissions are enforced.
- Messages reach intended recipients only.
- Dialogue is grounded in actual state.
- Events change schedules, attendance, space use, notifications, and memories.
- Save/load preserves company state.

### Phone, voice and audio
- Phone UI and all core interactions work with touch. No mouse dependency.
- Notifications are state-driven.
- Microphone permission is explicit.
- Voice fallback works if speech services fail.
- No unauthorized voice cloning.
- Spatial audio and occlusion tested in representative spaces.
- Voice identity stable across sessions.

### Wildlife
- Species-appropriate behaviors.
- Habitat needs and care workflows.
- Veterinary/safety states.
- Safe visitor interactions.
- Animal state persists.

### CINE
- All seven modes selectable.
- Camera does not change player position/state.
- World simulation continues.
- Previous view restored.
- Camera avoids geometry and characters.

### Graphics and performance
- Exterior/interior graphics separation matches the owner clarification.
- Interior detail remains visible through tower glass according to documented visibility rules.
- No exterior quality rule silently removes gameplay or simulation.
- Audio source quality remains consistent between interior/exterior.
- FPS, frame time, memory, CPU/GPU, loading and thermal behavior measured on named hardware.
- Test low/mid/high-tier Android phones and tablets. Do not test or target Windows.
- Test dense NPC scenes, rain, indoor/outdoor transitions, vehicles, CINE.

### Persistence
- Player, world, NPC, company, building, wildlife, and vehicle state persist.
- Interrupted/corrupted saves, migration, and recovery tested.
- Offline progression tested at short and long intervals.
- No duplicate NPCs, duplicated transactions, or impossible schedule jumps after reload.

A feature is accepted only when it exists in the actual project, is integrated, has a reproducible test, has recorded results, has documented limitations, and can be inspected or played by the owner.

---

## 23. OPEN DECISIONS: DO NOT INVENT

Keep unresolved items visible in a decision log, including:
- Exact internal messaging app name.
- Detailed floor-by-floor room layouts and subdepartment allocation.
- Exact B1/B2/B3 distribution.
- Final tower dimensions, architectural drawings, structural plans, and campus dimensions.
- Official logo source file and other owner assets if not present.
- Animal species list and sanctuary capacity.
- Vehicle roster and licensed vehicle assets.
- Music catalog and licensing.
- Speech recognition/TTS provider, cost, privacy, and fallback.
- Runtime NPC population size.
- Detailed company financial model, salaries, dividends, taxes, and economy.
- City map boundaries and district names.
- Minimum and recommended Android device specifications only.
- Localization beyond Vietnamese-first support.
- Paid services/assets/cloud compute/plugins.

Do not turn an open item into a permanent design decision without owner approval. Present concise options and consequences.

---

## 24. REQUIRED FIRST RESPONSE

Before extensive coding, return a concise but substantive report containing:

### A. Source confirmation
- Confirm whether the full `niar.txt` was retrieved and read.
- List any inaccessible sections or missing assets.
- Confirm NIAR MINE is separate from 800 AI.

### B. Environment capability
- State actual available tools, runtime, filesystem, engine, and build capability.
- State clearly whether genuine UE5 project creation/building is possible here.
- State Android packaging capability only if verified. Windows packaging is not part of this project.

### C. Understanding
- Summarize the product and non-negotiable requirements.
- Separate fixed requirements from open decisions.
- Include the later dual-graphics-world clarification.

### D. Architecture
- Module map.
- Data ownership.
- Event/API boundaries.
- Persistence.
- NPC AI architecture and fallback.
- Streaming and performance strategy.
- Exterior/interior rendering strategy.

### E. Delivery plan
- Vertical slices.
- Dependencies.
- Milestones.
- Measurable acceptance criteria.
- Smallest genuinely integrated playable slice that proves the architecture without replacing the full vision.

### F. Risks
- Technical.
- Mobile performance.
- Content/asset production.
- Licensing.
- Privacy.
- External AI dependencies.
- Production environment and zero-budget limitations.

### G. Traceability
Every requirement must map to:
- Requirement ID.
- Source section.
- Priority.
- Module.
- Dependencies.
- Planned artifact.
- Acceptance test.
- Current status.

After this report, begin producing actual project artifacts. Do not stop after another proposal document.

---

## 25. REQUIRED HANDOFF PACKAGE

At each milestone, provide:
- Actual source/project files and repository changes.
- UE5 project files/configuration when genuinely available.
- Folder/module architecture.
- Build/run instructions.
- Android packaging instructions and APK only if actually buildable.
- Asset inventory and license records.
- Official logo integration status.
- Data schemas and configuration documentation.
- Architecture diagrams.
- Requirement traceability matrix.
- Test plan and real test results.
- Performance report with hardware/build/scene/method details.
- Known issues and deferred requirements.
- External API/plugin/cloud list with pricing, privacy, fallback.
- Save format and migration notes.
- Roadmap and dependencies.

Never deliver only a screenshot, concept video, static render, single HTML page, nonfunctional menu, random-wandering NPCs, or a document falsely claiming integration.

---

## 26. EXECUTION BEHAVIOR

Work in small, verifiable steps.

For every milestone:
1. State the goal.
2. Identify source requirements.
3. List dependencies.
4. Create complete artifacts.
5. Run available build/tests.
6. Report exact commands and actual results.
7. Update requirement statuses.
8. Record blockers and open decisions.
9. Identify the next concrete step.

Do not ask the owner to repeat information already present in the source specification or this prompt. Ask only for genuinely missing owner-controlled assets, approvals, or decisions that cannot be safely inferred.

Do not claim work is underway if no tool action or artifact creation has occurred. Do not claim success until the environment reports success.

**Start now with the complete source audit and environment capability report. Then proceed to real, testable work.**

END OF GEMINI INDEPENDENT AGENT MASTER EXECUTION PROMPT
