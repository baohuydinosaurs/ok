# NIAR MINE | Android-first browser runtime and UE5 reference foundation

This repository contains an Android-first browser runtime prototype under `web/niar/`, alongside a separate native Unreal Engine C++ reference foundation. Neither is a completed game. The browser runtime has not yet been verified on a live Android device, and the UE5 source has not been compiled.

## Implemented source modules

- UE5 C++ game module, game/editor targets, and native game mode.
- Android-only project target declaration and mobile virtual joystick mappings.
- Third-person player character with camera boom and touch-callable interaction entry point.
- Player camera line trace that invokes a formal world-interaction interface.
- Sliding door actor with open/close state and smooth movement.
- World subsystem with a deterministic in-game day/time clock and minute-advance event.
- NPC schedule component that updates from the simulation clock using deterministic local rules.
- Versioned local SaveGame payload and GameInstance persistence subsystem for player transform and simulation time.
- NPC needs-driven navigation, tagged activity stations, station queues, timed service, and prototype restaurant waiter/kitchen/chef workflows.
- World-zone art readiness validation, spline roads/sidewalks/curbs/markings, and deterministic instanced roadside props.
- Local deterministic weather simulation and an opt-in weather-reactive material component.
- Authored vehicle/pedestrian/service route splines and a world route registry with nearest-route queries.
- Parking facility rows with generated slot triggers, occupancy counts/events, and optional instanced bay markings.
- Pond, reflecting pool, and fountain-basin actor foundation with player overlap events and weather-reactive water material parameters.
- Save schema v3 stores current weather state while retaining v1/v2 save loading compatibility.
- Two-approach intersection signal controller with vehicle signal heads, pedestrian signal heads, and overlap-based crossing requests.
- Route-bound traffic stop lines and a vehicle spline follower with acceleration, braking, speed limits, and signal-aware stopping.

## Status truth table

| Area | Status |
|---|---|
| Native UE5 C++ source committed | IMPLEMENTED |
| Player movement/camera source | IMPLEMENTED, NOT COMPILED |
| Interaction interface and sliding door source | IMPLEMENTED, NOT COMPILED |
| Simulation clock and NPC schedule source | IMPLEMENTED, NOT COMPILED |
| Local save/load source | IMPLEMENTED, NOT COMPILED |
| Data-driven floor definition and access component | IMPLEMENTED, NOT COMPILED |
| Elevator travel/access controller source | IMPLEMENTED, NOT COMPILED |
| Elevator Blueprint events and timed door-state machine | IMPLEMENTED, NOT COMPILED |
| NPC base character with age/height validation and schedule component | IMPLEMENTED, NOT COMPILED |
| NPC hunger/thirst/energy/social/hygiene simulation | IMPLEMENTED, NOT COMPILED |
| NPC identity/transform/needs persistence (records retained in schema v3) | IMPLEMENTED, NOT COMPILED |
| Vehicle/pedestrian/service route authoring and route registry | IMPLEMENTED, NOT COMPILED |
| Parking bay layout and tagged-vehicle occupancy events | IMPLEMENTED, NOT COMPILED |
| Water-feature weather material integration | IMPLEMENTED, NOT COMPILED |
| Weather snapshot in save schema v3 with v1/v2 compatibility | IMPLEMENTED, NOT COMPILED |
| Two-approach signal phases and all-red clearances | IMPLEMENTED, NOT COMPILED |
| Pedestrian crossing requests and walk/flashing-clearance phases | IMPLEMENTED, NOT COMPILED |
| Route-bound traffic stop-line markers | IMPLEMENTED, NOT COMPILED |
| Vehicle spline follower with speed limit and acceleration/braking | IMPLEMENTED, NOT COMPILED |
| Signal-aware stopping at configured intersections | IMPLEMENTED, NOT COMPILED |
| Player wallet component | IMPLEMENTED, NOT COMPILED |
| Item definition Primary Data Asset | IMPLEMENTED, NOT COMPILED |
| ID-based inventory component | IMPLEMENTED, NOT COMPILED |
| Faction definition data asset | IMPLEMENTED, NOT COMPILED |
| Per-faction reputation component | IMPLEMENTED, NOT COMPILED |
| Objective definition data asset | IMPLEMENTED, NOT COMPILED |
| Runtime objective progress subsystem | IMPLEMENTED, NOT COMPILED |
| World point-of-interest actor | IMPLEMENTED, NOT COMPILED |
| Clearance/keycard access terminal | IMPLEMENTED, NOT COMPILED |
| Keycard item definition | IMPLEMENTED, NOT COMPILED |
| Company definition data asset | IMPLEMENTED, NOT COMPILED |
| Department definition data asset | IMPLEMENTED, NOT COMPILED |
| Job role definition data asset | IMPLEMENTED, NOT COMPILED |
| NPC employee identity/status component | IMPLEMENTED, NOT COMPILED |
| Employee shift schedule component | IMPLEMENTED, NOT COMPILED |
| Work task definition data asset | IMPLEMENTED, NOT COMPILED |
| Workstation actor foundation | IMPLEMENTED, NOT COMPILED |
| Assigned-employee work task subsystem | IMPLEMENTED, NOT COMPILED |
| Company financial ledger component | IMPLEMENTED, NOT COMPILED |
| Company-funded payroll subsystem | IMPLEMENTED, NOT COMPILED |
| NPC social profile component | IMPLEMENTED, NOT COMPILED |
| Per-person relationship and trust component | IMPLEMENTED, NOT COMPILED |
| Bounded NPC event memory component | IMPLEMENTED, NOT COMPILED |
| Emotion state and intensity component | IMPLEMENTED, NOT COMPILED |
| Daily habit evaluation component | IMPLEMENTED, NOT COMPILED |
| NPC family-link component | IMPLEMENTED, NOT COMPILED |
| Social event definition data asset | IMPLEMENTED, NOT COMPILED |
| World social event log subsystem | IMPLEMENTED, NOT COMPILED |
| Dialogue topic definition data asset | IMPLEMENTED, NOT COMPILED |
| NPC conversation lifecycle component | IMPLEMENTED, NOT COMPILED |
| Android browser runtime core (10 JavaScript modules) | IMPLEMENTED, NOT DEVICE-TESTED |
| Mobile-first browser simulation interface | IMPLEMENTED, NOT DEVICE-TESTED |
| Local browser save/load prototype | IMPLEMENTED, NOT DEVICE-TESTED |
| Full playable NIAR MINE browser game | NOT IMPLEMENTED |
| Web behavior planner and NPC action scoring | IMPLEMENTED, NOT DEVICE-TESTED |
| Web NPC-to-NPC interaction resolver | IMPLEMENTED, NOT DEVICE-TESTED |
| Local Vietnamese dialogue catalog and dialogue selector | IMPLEMENTED, NOT DEVICE-TESTED |
| Conversation lifecycle and memory integration | IMPLEMENTED, NOT DEVICE-TESTED |
| Nearby NPC perception using 2D simulation coordinates | IMPLEMENTED, NOT DEVICE-TESTED |
| Social network circle analyzer | IMPLEMENTED, NOT DEVICE-TESTED |
| Shared community goals and contribution tracking | IMPLEMENTED, NOT DEVICE-TESTED |
| Group activity membership and capacity | IMPLEMENTED, NOT DEVICE-TESTED |
| Autonomous NPC behavior director | IMPLEMENTED, NOT DEVICE-TESTED |
| Android web UI for meetings, conversations and community goals | IMPLEMENTED, NOT DEVICE-TESTED |
| Web housing, home assignment and household registry | IMPLEMENTED, NOT DEVICE-TESTED |
| Web household routines and chore scheduling | IMPLEMENTED, NOT DEVICE-TESTED |
| NPC appointments and due-time events | IMPLEMENTED, NOT DEVICE-TESTED |
| NPC wallets and daily budget plans | IMPLEMENTED, NOT DEVICE-TESTED |
| Local market, stock and shopping inventory | IMPLEMENTED, NOT DEVICE-TESTED |
| Utility bill and payment ledger | IMPLEMENTED, NOT DEVICE-TESTED |
| Daily life director and daily wage prototype | IMPLEMENTED, NOT DEVICE-TESTED |
| Android UI for home, wallet, market and appointments | IMPLEMENTED, NOT DEVICE-TESTED |
| Web job catalog and NPC skill profiles | IMPLEMENTED, NOT DEVICE-TESTED |
| Web employment contracts and recruitment | IMPLEMENTED, NOT DEVICE-TESTED |
| Web work schedules and attendance records | IMPLEMENTED, NOT DEVICE-TESTED |
| Web salary ledger and payroll processing | IMPLEMENTED, NOT DEVICE-TESTED |
| Web work performance and promotion review | IMPLEMENTED, NOT DEVICE-TESTED |
| Web multi-day skill training | IMPLEMENTED, NOT DEVICE-TESTED |
| Android UI for careers, applications and training | IMPLEMENTED, NOT DEVICE-TESTED |
| Web vehicle registry and ownership | IMPLEMENTED, NOT DEVICE-TESTED |
| Web public transit stops and bus routes | IMPLEMENTED, NOT DEVICE-TESTED |
| Web taxi dispatch and route planning | IMPLEMENTED, NOT DEVICE-TESTED |
| Web traffic flow and parking state | IMPLEMENTED, NOT DEVICE-TESTED |
| Web NPC commute planning and Android UI | IMPLEMENTED, NOT DEVICE-TESTED |
| Unreal Build Tool compile | NOT TESTED |
| Android packaging / device launch | NOT TESTED |
| Actual 3D tower, art, lighting, animation | NOT IMPLEMENTED |
| Full NPC behavior, crowd simulation, animation and integrated world flow | NOT IMPLEMENTED / PARTIAL SOURCE |
| Integrated playable vertical slice | NOT IMPLEMENTED |

## Build requirements and next verification

Open `NIARMine.uproject` in an installed Unreal Engine 5 environment. Generate project files, compile the Development Editor target, and resolve all compiler errors before creating a test map. Then create `UNIARFloorDefinition` data assets for the floors to be served, assign them to an `ANIARElevator` Blueprint child with actual cabin and door meshes, and place a player start and an instance of `ANIARSlidingDoor` in a test level. Bind UMG touch controls to `Interact` and `RequestFloor`, verify access denial and allowed travel, then exercise `UNIARPersistenceSubsystem::SaveCurrentGame` and `LoadCurrentGame` from a test UI or Blueprint.

The project descriptor currently names UE 5.4. Update the engine association only to match the actual installed UE5 version. Android packaging requires the corresponding UE-supported Android toolchain and a real device for validation.

No Three.js dependency is used. The browser runtime uses vanilla HTML, CSS and JavaScript. No paid service or asset is required by the current source.


### NPC persistence scope

Save schema v2 stores the persistent GUID, display name, age, height, transform, and five needs values for NPC actors already present in the loaded world. Loading restores matching actors by GUID. It does not spawn missing NPCs, serialize navigation/relationships/inventory, or prove persistence in a running UE build.

## NPC schedule-driven navigation (source implemented, runtime unverified)

NPCs now include a native `UNIARNPCNavigationComponent`. When their deterministic schedule changes activity, the component searches the current level for the first actor carrying the matching destination tag and asks the NPC's `AAIController` to move there.

Destination actor tags:
- `NIAR_Sleeping`
- `NIAR_Preparing`
- `NIAR_Commuting`
- `NIAR_Working`
- `NIAR_Eating`
- `NIAR_Exercising`
- `NIAR_Socializing`
- `NIAR_Relaxing`

UE5 level setup still required: place destination actors, assign the tags above, add a NavMeshBoundsVolume covering walkable space, and build navigation data. NPCs must be spawned/placed with AI possession enabled. This code does not create rooms, furniture, schedules per individual, crowd avoidance, elevator traversal, or guarantee a reachable path. Missing destination or AI controller means no movement request is issued. No UE build or runtime test has been performed.

## Needs-driven NPC goals (source implemented, runtime unverified)

NPC navigation now checks urgent needs before falling back to the scheduled activity. Priority order and destination actor tags:
1. Thirst below 25: `NIAR_Drinking`
2. Hunger below 25: `NIAR_Eating`
3. Energy below 20: `NIAR_Resting`
4. Hygiene below 20: `NIAR_Hygiene`
5. Social below 20: `NIAR_Socializing`

The needs component broadcasts a native change event after simulation updates or explicit recovery, allowing navigation to reconsider the NPC's goal. Repeated movement requests are skipped while the same destination request remains active.

This is goal selection and movement-request plumbing, not a complete needs-action loop. Level authors must provide tagged destination actors and NavMesh. Reaching a destination does not yet trigger eating, drinking, bathing, sleeping, or social interaction automatically; those interactions and their animations/recovery triggers remain future work. If no matching destination exists, the NPC stops rather than inventing a location. No build or runtime test has been performed.

## NPC destination arrival and need recovery (source implemented, runtime unverified)

The NPC navigation component now listens for AI move completion. On a successful arrival it applies deterministic recovery to the relevant need:
- `NIAR_Drinking`: restores thirst
- `NIAR_Eating`: restores hunger and a small amount of thirst
- `NIAR_Resting` / `NIAR_Sleeping`: restores energy
- `NIAR_Hygiene`: restores hygiene
- `NIAR_Socializing`: restores social need
- `NIAR_Exercising`: consumes additional energy and thirst

A successful arrival is treated as having reached the current destination, preventing the same goal from repeatedly issuing movement and recovery. A later schedule or need-priority change can select a new destination.

Important limitation: this is an arrival-triggered abstract gameplay effect, not a timed animation or fully simulated interaction. It does not verify that the destination actor represents a usable resource, and it does not yet include interaction duration, queues, resource stock, social partner selection, or authored animation. Place tagged destination actors and configure NavMesh before expecting movement. UE compilation and runtime remain untested.

## Stock-aware NPC activity stations (source implemented, runtime unverified)

NPC recovery is now supplied by `ANIARNPCActivityStation` actors rather than being granted automatically by the navigation component.

Each station exposes editable properties:
- `DestinationTag`: one of the NPC goal tags, such as `NIAR_Drinking`, `NIAR_Eating`, `NIAR_Resting`, `NIAR_Hygiene`, `NIAR_Socializing`, or `NIAR_Exercising`
- `StockCount`: positive values are finite uses; zero disables the station; negative means unlimited
- Recovery values for hunger, thirst, energy, social and hygiene
- Optional energy and thirst costs, useful for exercise

The navigation component searches only stations with a matching tag and available stock. On successful arrival it asks that exact station to serve the NPC. Stock is consumed only if the NPC and needs component are valid. If a station runs out while an NPC is travelling, service fails and the NPC searches again on its next destination refresh.

Authoring setup: place an `ANIARNPCActivityStation` in the level (or make a Blueprint child), set its `DestinationTag` and stock/recovery values, and add a visual mesh to the Blueprint child if needed. Ensure a NavMesh covers the route and station. Multiple stations can share a tag; each has its own stock.

Limitations: this is a simple finite-use service point, not yet a timed queue or animated interaction. Stock is currently runtime actor state and is not included in the save-game schema. It is not replicated for multiplayer. UE compilation and runtime remain unverified.

## NPC station queue and timed service (source implemented, runtime unverified)

Activity stations now process arriving NPCs through a first-in, first-out queue:
- Each station has a configurable `ServiceDurationSeconds` (default 4 seconds).
- One NPC is served at a time; later arrivals wait in queue.
- Finite stock is reserved against the active customer and waiting customers, preventing more customers from claiming the last uses than the station can fulfill.
- Stock is consumed only when the service finishes successfully.
- When service completes, the station applies its configured need recovery/cost and notifies the NPC navigation component to select its next goal.
- The station exposes `GetWaitingCount()` for UI/Blueprint display.

This is a simple logical queue. It does not yet move waiting NPCs into physical queue slots, display queue UI, persist queue/stock state, or handle multiplayer replication. The service timer uses real game-world seconds and therefore follows normal game pause/time-dilation behavior. UE compilation and runtime remain unverified.

## Physical NPC queue positioning (source implemented, runtime unverified)

The station now assigns world-space queue positions behind its service point:
- `QueueSpacing` controls the distance between queue positions (default 110 Unreal units / cm).
- Waiting NPCs receive AI `MoveToLocation` requests for their FIFO slot, aligned behind the station along its local forward axis.
- When the active customer finishes, the next NPC is promoted and routed to the station's service point.
- The service timer starts only after the active NPC is within the station's arrival radius.
- When the queue advances, remaining waiting NPCs are re-issued their updated slot destinations.

Level setup: orient the station so its local forward axis points toward the approach/front of the service point. Leave navigable floor space behind it for queue slots and ensure the NavMesh covers both the service point and every queue position. Adjust `QueueSpacing` for the NPC capsule size and environment.

Limitations: queue positions are computed from the station transform, not authored slot actors; there is no collision-aware slot reservation across different stations, queue animation, visible queue markers, or save persistence yet. If the NavMesh does not cover a slot, AI path requests may fail. UE compilation and runtime remain unverified.

## Indoor waiting-room seating for NPC service (source implemented, runtime unverified)

Stations can now be configured with authored waiting-seat marker actors:
- Set `WaitingSeatPoints` on the station instance to an ordered list of marker actors placed on chairs inside the waiting room.
- NPCs waiting behind an active customer navigate into the building to their assigned marker.
- On arrival, the station stops their movement, aligns their facing direction to the marker, and fires the Blueprint event `OnNPCSeated(NPC, SeatIndex)`.
- When the NPC becomes next in line, `OnNPCCalledToService(NPC)` fires and the NPC is routed from the seat to the service point.
- If the queue order changes, NPCs are reassigned to the correct seat. NPCs already seated in their unchanged slot are not needlessly moved.
- If there are more waiting NPCs than seat markers, overflow customers use the previous world-space queue positions behind the station.

Blueprint animation hook-up: create a Blueprint child of `ANIARNPCActivityStation`, assign seat marker actors in the instance's `WaitingSeatPoints` array, implement `OnNPCSeated` to switch the NPC's animation state to sitting, and implement `OnNPCCalledToService` to return it to standing/walking. The C++ source handles navigation, seat assignment and event timing; it does not contain or invent a sitting animation asset.

Place the seat markers inside the actual waiting room, with a continuous NavMesh path from the entrance to each marker and from each marker to the service counter. Marker actor rotation defines the seated facing direction.

Limitations: there is no chair collision/occupancy component, IK or physical attachment to a chair yet. The sitting pose depends on the project's NPC Animation Blueprint implementing the events. UE compilation and in-engine behavior remain unverified.

## Restaurant waiter order and table-delivery workflow (source implemented, runtime unverified)

A station can optionally use waiter-led table service instead of sending the customer to a counter. Configure on the station instance:
- Enable `bEnableWaiterDelivery`.
- Assign `AssignedWaiter` to an NPC with an AI controller.
- Assign `KitchenPoint` to an actor placed at the kitchen pass.
- Configure `WaitingSeatPoints` with the customer table/chair markers inside the restaurant.
- Tune `OrderTakingSeconds`, `FoodPreparationSeconds`, and `FoodDeliverySeconds`.

Flow:
1. The customer enters and navigates to an assigned waiting-room seat. When a seat marker is configured, the station does not promote that customer until the NPC has arrived and entered the seated state.
2. The waiter walks to the seated customer and spends the order-taking duration.
3. The waiter walks to the kitchen marker and waits for the preparation duration.
4. The waiter returns to the same customer table and spends the delivery duration.
5. The station completes service, consumes one stock unit, applies the configured need recovery/cost, releases the customer's seat, and advances the FIFO queue.

Blueprint animation hook: implement `OnRestaurantWaiterStageChanged(Waiter, Customer, Stage)` on a Blueprint child of the station. Stage values are 0=Disabled, 1=MoveToCustomer, 2=TakeOrder, 3=MoveToKitchen, 4=PrepareFood, 5=ReturnToCustomer, 6=DeliverFood. Use this event to drive waiter poses such as greeting, writing an order, carrying a tray, and placing food. The event reports state; no animation or food prop asset is included by this code.

This is a single-waiter, single-active-order prototype. It does not yet model a menu, specific dishes, payment, kitchen inventory, cooks, multiple waiters, table reservations, or actual food objects. The preparation and delivery phases are timers, not a fully simulated kitchen. If the waiter has no AI controller or required references are missing, the station falls back to the existing counter-service behavior. UE compilation and in-engine behavior remain unverified.

## Restaurant menu and kitchen order queue (source implemented, runtime unverified)

A dedicated `ANIARRestaurantKitchen` actor now provides a FIFO kitchen queue:
- Recipes map a dish ID to an ingredient ID, required ingredient units, and preparation duration.
- Stations submit a dish order and retain its order GUID.
- The kitchen processes one order at a time and exposes `Queued`, `Preparing`, `Ready`, and `Failed` states.
- Optional tracked ingredient inventory can reject an order when the required ingredient stock is missing or insufficient.
- Blueprint event `OnKitchenOrderStateChanged` exposes order transitions for kitchen animations, UI, and sound.

The restaurant station now has editable `MenuItems`. Each menu entry defines a dish ID, display name, and the need recovery delivered by that dish. Implement `ChooseRestaurantDish(Customer)` in the station Blueprint to select a menu item; if it returns an invalid/unlisted dish, the first configured menu entry is used as the deterministic fallback. The station sends the selected dish to its assigned `KitchenSystem`, waits for the kitchen order to become Ready, and only then returns the waiter to the customer. A failed/missing recipe or insufficient tracked ingredients does not grant the dish's need recovery.

Authoring:
1. Place an `ANIARRestaurantKitchen` actor in the level.
2. Add recipe rows with unique dish IDs, ingredient IDs, units, and preparation durations.
3. If `bRequireTrackedIngredients` is enabled, populate `IngredientStock` with ingredient quantities.
4. On the restaurant station, assign `KitchenSystem`, add `MenuItems` using the same dish IDs as the kitchen recipes, and implement `ChooseRestaurantDish` if customer-specific selection is desired.
5. Keep the waiter and customer routes covered by NavMesh.

Limitations: the menu is a data list, not yet a rendered in-game menu UI. Dish selection is delegated to Blueprint and defaults to the first item; there is no built-in price, payment, food mesh, plate/tray, chef character, ingredient supplier, spoilage, or persistence for kitchen orders/inventory. The kitchen is a deterministic queue/timer, not a cooking animation simulation. UE compilation and runtime remain unverified.

## Chef NPC and kitchen work-point movement (source implemented, runtime unverified)

The kitchen actor can now optionally use an assigned NPC as its chef:
- Assign `AssignedChef` to an NPC with an AIController.
- Assign `ChefWorkPoint` to a marker actor at the preparation counter.
- When an order reaches the front of the kitchen FIFO queue, the chef receives a MoveToActor request.
- The preparation timer pauses until the chef is within 150 cm of the work point.
- `OnChefWorkStageChanged(Chef, OrderId, Stage)` exposes stage 1=walking to station, 2=preparing, 3=order completed for Blueprint animation and prop logic.
- If the chef or work-point becomes invalid, or the chef does not reach the work point within 45 game-world seconds, that order fails and the queue continues.
- If no chef/work-point pair is assigned, the kitchen retains its earlier abstract timed-preparation mode.

The waiter still waits for the kitchen order to become Ready before returning to the customer. Place the chef work marker on a reachable NavMesh area and ensure the chef is AI-possessed. This is a single-chef, one-order-at-a-time workflow. It does not yet model ingredient pickup animations, cooking stations as separate resources, multiple chefs, actual recipe steps, food meshes, or a persistent kitchen job board. UE compilation and in-engine behavior remain unverified.


## World-wide high-detail visual direction (DESIGNED, art assets not yet built)

The high-detail art target applies to the **entire playable world**, not only the 81-floor tower. The tower is the visual anchor, but the surrounding campus, connected city, public spaces, roads, sidewalks, shops, restaurants, offices, residential blocks, parking areas, wildlife sanctuary, vegetation, vehicles, and every authored interior must receive deliberate environment-art treatment. Do not use the tower as the only finished-looking location while representing the rest of the world as empty terrain or a flat backdrop.

### Global art standard

- Use the project's Realistic Hybrid / Adaptive Luxury Realism direction consistently across architecture, landscape, props, vehicles, materials, lighting, weather, and human characters.
- Build recognizable, detailed 3D environments for all major world zones. Each zone needs a coherent silhouette, material palette, lighting identity, readable landmarks, and functional spatial layout.
- The campus receives the highest density of authored environmental detail. The connected city remains a real explorable and spatially connected environment, with authored streetscapes and district landmarks rather than a disconnected panorama.
- Interior quality is not exclusive to tower interiors. Restaurants, shops, offices, homes, public buildings, transport facilities, and sanctuary facilities also need authored interiors wherever players or cameras can enter or see inside.
- Through tower and building glazing, preserve convincing interior visibility and lighting. Avoid opaque or fake window cards where a visible interior is required.
- Stylized elements are allowed for entertainment spaces, decorative effects, and selected UI, but they must coexist within the unified world art direction rather than making unrelated zones look like different games.

### Quality and performance rules

- High-detail source assets and authored visual identity are required across all zones. Platform adaptation may change render distance, shadow quality, shader complexity, texture resolution, foliage density, and LOD selection; it must not turn non-tower zones into crude placeholders.
- Use distance-based LOD/HLOD, streaming, occlusion, instancing, scalable effects, and dynamic resolution to preserve the overall art direction on Android and PC.
- Keep near-field spaces and all player-accessible interiors richly readable. Preserve key silhouettes, materials, lighting cues, signage, and landmark identity at distance.
- A graphics-performance reduction is a rendering-budget decision, not permission to remove gameplay content, simulation, navigation, NPC activity, or world-zone identity.
- Separate visual LOD from simulation LOD. Distant NPCs may use cheaper animation/simulation updates while the city, buildings, traffic, and major visual landmarks remain coherent.
- Profile actual representative scenes on real Android devices and Windows PCs before claiming a preset or frame-rate target is achieved.

### Required representative art slices

Before claiming the world art pipeline is established, create and review representative UE5 scenes for: (1) tower lobby and a furnished office floor, (2) campus plaza and landscaped grounds, (3) a connected city street with traffic and storefronts, (4) a restaurant/shop interior, (5) a residential/public-service street block, and (6) a sanctuary habitat. These are art-validation slices, not substitutes for completing the world. Each slice must use real UE5 meshes, materials, lighting, collision, and streaming setup rather than static concept mockups.

**Current status:** this repository currently contains gameplay/source scaffolding only. No production environment meshes, material library, texture sets, lighting scenes, foliage sets, vehicle art, character art, or finished UE5 environment levels are included. This section records the owner-facing visual direction and acceptance criteria; it does not claim that high-detail graphics have already been created or tested.


## World-zone art authoring actor (source implemented, UE validation pending)

Added `ANIARWorldZone`, a reusable UE5 authoring actor for every major world area. Supported zone types include tower interiors, campus, city streets, commercial interiors, residential districts, public services, and the wildlife sanctuary. The actor provides an overlap volume with Blueprint enter/exit events, an art-tier label, accessibility/interior-visibility requirements, references for architecture/interior/prop/foliage meshes and surface materials, plus lighting-rig and hero-landmark assignments.

Use `ValidateArtReadiness` in the editor to check that a zone has a minimum set of assigned art references, materials, foliage where relevant, a lighting rig, and a landmark. These are minimum authoring gates, not a guarantee of photorealism or a substitute for visual review. Meshes and materials are soft references; this actor does not fabricate assets or automatically populate a scene.

Recommended first authored zones: campus plaza, connected city street, commercial/restaurant interior, residential/public-service block, sanctuary habitat, and tower lobby/office floor. The same art-readiness rules apply outside and inside the tower. No production art assets, UE build, editor validation, or runtime overlap test are included in this commit.


## Spline road and sidewalk authoring (source implemented, UE validation pending)

Added `ANIARRoadSpline`, a reusable spline-based road actor for the outdoor city and campus. Edit the spline control points to define straight roads, curves, junction approaches, and closed-loop routes. The actor generates spline-deformed components for the road surface and optional left/right sidewalks, with editable road width, sidewalk width, sidewalk gap, and collision settings. It can rebuild in the editor when construction properties change or through the `RebuildRoad` call-in-editor action.

### Mesh authoring contract

Assign authored static meshes for the road and sidewalk. Each strip mesh should run along local X, use local Y for its cross-section width, and be authored at 100 cm nominal width; the actor scales the cross-section to the configured dimensions. Use clean UVs with longitudinal tiling suitable for long roads, correct pivots, and collision appropriate for a walkable surface. The default spline is only a small starter curve and must be edited for the actual road layout. No road, curb, sidewalk, asphalt, lane-marking, streetlight, foliage, or city-building art assets are bundled by this actor.

### Current scope and limitations

This is a geometry-authoring foundation, not a complete traffic or street system. It does not generate junction topology, intersection logic, crosswalks, drainage, sidewalk ramps, street furniture, road signs, traffic lights, vehicle driving AI, pedestrian crowd navigation, or city blocks. Optional curb and centre-marking strips are supported when authored meshes are assigned. Those should be authored as dedicated modular assets/systems rather than baked into one generic mesh. UE compilation, editor construction, collision, Android performance, and visual quality have not been tested. Apply the same high-detail source-art standard to roads and streets outside the tower as to tower grounds and interiors.


## Spline-based street landscape and instanced props (source implemented, UE validation pending)

Added `ANIARStreetLandscape`, a reusable spline authoring actor for distributing street trees, shrubs, flower planters, benches, lamps, bollards, and other modular props along campus paths and city streets. Each configurable `FNIARStreetPropLayer` defines its own Static Mesh, spacing, signed lateral offset from the spline, longitudinal/lateral jitter, scale range, yaw range, deterministic seed offset, spline alignment, and shadow setting. Instances are grouped into Hierarchical Instanced Static Mesh Components per layer to reduce component overhead for repeated props.

### Suggested layer setup

- Trees: wide spacing, offset behind the sidewalk edge, larger scale variation kept subtle.
- Shrubs/planters: medium spacing and smaller lateral jitter.
- Streetlights: regular spacing, low yaw variation, fixed scale.
- Benches/bins/bollards: authored offsets near pedestrian areas, with collision enabled only where needed.
- Flower beds: use dedicated modular meshes and denser spacing in plazas, not blindly along every road.

Edit the actor spline to follow the intended sidewalk/path alignment, then add one or more prop layers and assign the corresponding authored meshes. The same deterministic random seed produces repeatable placement when the spline and layer settings do not change. Use separate actors/layers for opposite sides or distinct planting palettes when their rhythm differs.

### Scope and limitations

This actor places authored meshes; it does not generate trees, foliage, flowers, street furniture, terrain, landscape materials, or lighting assets. It does not perform terrain projection, slope/ground collision sampling, obstacle avoidance, utility clearance, intersection-aware placement, procedural biome selection, growth simulation, or seasonal changes. It should be placed along a prepared spline on a reasonably level surface until terrain-aware placement is added. UE compilation, editor reconstruction, visual review, collision, and Android performance have not been tested. Do not describe this source utility as completed city scenery or as a production-ready vegetation system.


## Deterministic weather and material response (source implemented, UE validation pending)

Added a local `UNIARWeatherSubsystem` that advances from the existing simulation-clock minute event, not wall-clock timers or external services. Weather states include Clear, Cloudy, Rain, Storm, and Fog. The subsystem tracks intensity, wind speed/direction, surface wetness, fog density, and a deterministic random seed. Weather transitions are scheduled in simulated minutes; owners/Blueprints can override the current state and duration through `SetWeather`. Wetness accumulates during rain/storm and decays gradually after precipitation. The subsystem broadcasts `OnWeatherChanged` when the weather profile or meaningful wetness changes.

Added `UNIARWeatherMaterialComponent` for environment actors whose materials expose optional scalar parameters:
- `NIAR_Wetness`
- `NIAR_RainIntensity`
- `NIAR_WindStrength`
- `NIAR_FogDensity`

Parameter names are editable per component. It creates dynamic material instances for the owning actor's primitive components, applies current weather on BeginPlay, listens for weather changes, and unbinds on EndPlay. This is an opt-in material response hook; it does not create rain particles, puddle geometry, wet-road shaders, wind-bent foliage, global fog, cloud layers, sky lighting, thunder audio, or weather animation assets. Those visuals/audio must be authored and connected separately. The subsystem is deterministic for a fixed seed and event sequence, but the current weather state is not yet included in SaveGame persistence. UE compilation and runtime behavior are not tested.

## Road spline detailing extension (source implemented, UE validation pending)

Extended `ANIARRoadSpline` with optional left/right curb strips and an optional centre-lane marking strip, in addition to the road surface and sidewalks. Configure curb width and lane-marking width independently. The marking mesh/material should be authored with a repeating or dashed UV pattern if dashed road lines are desired; the code does not create painted line art. Curb and marking meshes are optional references, and no production road assets are bundled. Intersection geometry, crosswalks, lane arrows, traffic signals, drains, tactile paving, ramps, parking bays, road signs, and traffic logic remain separate work.

## Current environment implementation boundary

The environment source now includes road/sidewalk spline construction, optional curb/centre-marking strips, deterministic instanced roadside prop placement, world-zone art readiness checks, a local weather state simulation, and a material response component. These are authoring/runtime code foundations, not completed scenery. No production terrain, foliage, building, road, furniture, weather VFX, or material library has been supplied. No UE5 compile, editor validation, packaged build, or Android device test has been performed.


## Connected-city route, parking, and water foundations (source implemented, UE validation pending)

### Vehicle and pedestrian route authoring

Added `ANIARVehicleRoute`, an editable spline route with a stable route ID, route type (public traffic, campus service, emergency, pedestrian), speed limit, one-way metadata, and enabled/disabled state. Blueprint/C++ callers can query route length, world transform and direction at a distance, project a world position to the nearest route distance, and validate route progress.

Added `UNIARTrafficRouteSubsystem` to discover placed route actors at world begin play, refresh the registry after runtime route changes, filter enabled routes by type, and find the nearest compatible route to a world position. This is route data and discovery infrastructure only: it does not spawn vehicles, drive AI, resolve intersections, obey traffic lights, avoid collisions, or simulate congestion.

### Parking facility rows

Added `ANIARParkingFacility`. An authored spline defines a parking row; slot count, spacing, width, depth and lateral offset define individual bays. The actor generates query-only overlap boxes for each valid bay and optionally creates instanced bay-marking meshes. It reports occupied/available counts, exposes the occupant by slot index, and broadcasts occupancy changes for UI, security, and parking management integrations.

Only actors carrying the configurable `NIAR_Vehicle` tag count as parked vehicles. The current occupancy prototype records the first tagged actor entering each bay and clears it when that same actor exits. It does not reserve spaces, assign permits, distinguish vehicle classes, spawn vehicles, calculate fees, manage multi-level garages, or persist occupancy. Assign collision responses on vehicle actors so they overlap the slot triggers. The spline must be long enough for the requested spacing; excess slots are omitted rather than stacked at the endpoint.

### Water features

Added `ANIARWaterFeature` with authored basin and water-surface mesh components, a player overlap volume, and Blueprint entry/exit events. Its water material can receive `NIAR_RainIntensity`, `NIAR_WindStrength`, and `NIAR_Wetness` scalar parameters from the existing weather subsystem. Use this actor for a pond, reflecting pool, fountain basin, or similar authored feature.

It does not generate water geometry, fountains, particle splashes, swimming, buoyancy, fluid simulation, reflections, or water audio. Those require authored meshes/materials and separate visual/audio systems.

### Weather persistence

Save schema version 3 now stores the active weather state and intensity. Loading schema v1 and v2 remains accepted; those older saves simply have no weather snapshot. Restoring weather uses the subsystem's normal transition duration rather than restoring the exact remaining transition timer, and does not persist wetness, wind direction, or random-stream internal state.

### Verification boundary

These additions are native UE5 C++ source and authoring foundations only. They have not been compiled in Unreal Editor, exercised in a map, packaged, or profiled on Android. No production road, vehicle, parking, terrain, water, or environment assets are included. Route splines are not a completed traffic simulation, and parking overlap events are not a complete parking-management product.


## Traffic signal and pedestrian crossing foundation (source implemented, UE validation pending)

Added `ANIARTrafficSignal` and `ANIARPedestrianSignal` as authored signal-head actors. Each accepts an assigned static mesh/material and can drive an emissive/vector material parameter named `NIAR_SignalColor` (configurable). Traffic heads expose Red, Amber, and Green aspects. Pedestrian heads expose Don't Walk, Walk, and Flashing Don't Walk states; the controller drives all three states during the crossing cycle.

Added `ANIARIntersectionController`, a deterministic two-approach signal state machine:
- Approach A green, amber, all-red clearance.
- Approach B green, amber, all-red clearance.
- Queued pedestrian crossing request.
- Pedestrian Walk, flashing Don't Walk clearance, and final all-red clearance while both vehicle approaches remain red.
- Editable phase durations and a fail-safe all-red state when disabled.
- Blueprint phase-change event for presentation, traffic logic, and debugging.

Added `ANIARPedestrianCrossingRequest`, an overlap volume that requests a crossing from its assigned controller. It can accept any Pawn, only player-controlled Pawns, or actors carrying a configured tag. Requests are queued as a boolean and served at the next safe pedestrian phase.

Authoring requirements: place one controller per compatible two-approach intersection; assign every signal head to the correct approach array; assign pedestrian signal heads; place crossing request volumes and point them to the controller; assign meshes/materials with the configured vector parameter. No signal meshes/materials are bundled.

Limitations: this is a two-approach fixed-time prototype, not a general multi-lane traffic controller. It has no vehicle detectors, adaptive timing, turn arrows, protected left turns, multi-intersection coordination, emergency preemption, traffic-light networking, vehicle stopping/queue simulation, crosswalk geometry, or autonomous vehicle driving. Pedestrian Flashing Don't Walk is included before the final all-red clearance. The controller currently uses world DeltaSeconds, not the NIAR simulation clock. UE compile, map integration, and Android testing have not been performed.


## Signal-aware vehicle route following (source implemented, UE validation pending)

Added `ANIARTrafficStopLine`, an authored marker bound to a route, an intersection controller, and approach A or B. It exposes a right-of-way query for the vehicle follower. The intersection controller now exposes Blueprint-pure green permission queries for both approaches.

Added `UNIARVehicleRouteFollowerComponent`, an attachable component for a vehicle actor. Assign a route and optionally one or more stop-line markers. The component:
- Projects the vehicle's starting position onto its assigned route.
- Can snap and align the vehicle to the route when starting.
- Advances route distance and moves the owner along the spline.
- Uses the lower of the requested cruise speed and the route speed limit.
- Applies configurable acceleration and braking.
- Computes a basic stopping distance and begins braking before a red or non-permitted signal.
- Holds at the stop line until the assigned approach receives a green phase.
- Supports looping routes or stopping at the route endpoint.

Authoring sequence: create a vehicle actor with a visible mesh and collision setup; add the route follower component; assign an authored `ANIARVehicleRoute`; add a stop-line actor for each controlled intersection approach and assign its route/controller/approach/distance; add those stop-line actors to the vehicle component's StopLines array; call `StartFollowingRoute` from the vehicle Blueprint or gameplay logic. The actor should carry the `NIAR_Vehicle` tag if it should count toward parking occupancy.

Limitations: this is a kinematic spline follower, not a complete vehicle physics or traffic AI system. It does not yet perform lane changing, car-following distance control, collision avoidance, intersection reservation, route choice, path replanning, parking maneuvers, turning decisions, pedestrian yielding, multi-lane support, or vehicle spawn/despawn management. It currently follows the spline's forward direction and does not interpret the route's one-way metadata. Signal stopping is based on explicitly assigned stop-line markers. The follower moves the owning actor with swept movement but does not currently reconcile route progress when a collision blocks that movement. UE compile, vehicle Blueprint integration, map behavior, and Android performance are not tested.


## Foundation batch: economy, inventory, social standing, objectives and access

Ten additional native UE5 modules have been added as separate C++ systems:

1. **Wallet component** — integer minor-unit balance, validated credit/debit, overflow checks, and atomic wallet-to-wallet transfer with change events. Currency formatting and a real payment provider are not included.
2. **Item definition** — Primary Data Asset catalog entries with stable item ID, category, description, stack limit, and base value.
3. **Inventory component** — ID-based item stacks, add/remove/count/has queries, and change events. It does not yet resolve catalog assets, equip items, or persist through the save subsystem.
4. **Faction definition** — authorable faction identity, display text, description, and optional emblem reference.
5. **Reputation component** — per-faction standing clamped to -100..+100 with change notifications. No NPC dialogue or faction AI consumes it yet.
6. **Objective definition** — static objective content and required progress/reward metadata.
7. **Objective subsystem** — runtime objective start/progress/completion ledger with Blueprint events. It is not yet connected to SaveGame, UI, objective definitions, rewards, or world event triggers.
8. **Point of interest actor** — stable world destination metadata for landmarks, shops, restaurants, offices, residences, public services, recreation and sanctuary locations. Discovery callback is exposed but no map/phone discovery registry exists yet.
9. **Access terminal actor** — interactable terminal that checks the user's native clearance component and, optionally, possession of a required keycard item ID. Blueprint children provide visuals and granted/denied behavior.
10. **Keycard definition** — item catalog specialization carrying clearance-level and access-group metadata. Current terminal authorization checks possession of its configured item ID plus the player's clearance; it does not yet compare the keycard asset's metadata to the terminal's group/level.

The player character now owns native Access, Inventory, Wallet and Reputation components by default. This is a source-level integration point, not a finished inventory/economy interface.

### Limits and verification

All ten modules are native C++ source and are **IMPLEMENTED, NOT COMPILED**. No Unreal Editor, UBT build, Android package, device runtime, authored Data Assets, inventory UI, wallet UI, map UI, or objective UI has been verified. Wallet, inventory, reputation and objective data are not yet wired into the existing SaveGame schema. Do not treat the reward value in an objective definition as automatically paid: reward settlement is not implemented.


## Foundation batch: company and workforce simulation

Ten additional native UE5 modules now define the first company-management layer:

1. **Company definition** — Primary Data Asset with stable company ID, legal/public names, starting-capital metadata and headquarters POI reference.
2. **Department definition** — Data Asset for department identity, purpose, parent department and office POI.
3. **Job-role definition** — Data Asset for role title, base daily pay, clearance requirement and management flag.
4. **Employee component** — Employee GUID, employer/department/role IDs, agreed daily pay and employment states (unemployed, active, leave, suspended, terminated). NPC base characters now own this component by default.
5. **Shift schedule component** — Configurable workdays and one or more daily time windows, including overnight shifts. Day-of-week convention is supplied by the caller and must be standardized by the future calendar/UI layer.
6. **Work-task definition** — Static task content, department ownership, required work units and completion-bonus metadata.
7. **Workstation actor** — Authored workplace identity, department/role/clearance requirements, work pose and Blueprint start/stop events. It does not yet reserve seats or move employees.
8. **Work-task subsystem** — Runtime task assignment and progress ledger. Only the assigned employee GUID can contribute progress. No task rewards are automatically paid.
9. **Company ledger component** — Integer minor-unit income/expense accounting with change notifications. It is an accounting balance, not a bank integration.
10. **Payroll subsystem** — Explicitly settles an approved amount from a company ledger to an employee wallet. It checks available company balance and rolls back the expense if wallet credit fails. It does not calculate payroll, taxes, overtime, benefits or automatic pay cycles.

### Integration and limits

The NPC base class now creates an employee component for each NPC. Payroll requires the caller to provide both the company's ledger component and the employee actor. Company definitions, departments, roles, tasks and workstation actors are content foundations; no hiring UI, org chart, recruitment, employee pathing, workstation occupancy, automatic shift attendance, performance review, business ownership/dividends or persistence integration has been built.

All ten modules are **IMPLEMENTED as source, NOT COMPILED or runtime-tested**. Existing zero-budget constraint is preserved: no paid API, cloud payroll service or external asset is required.


## Foundation batch: NPC social life and relationships

Ten independent native UE5 modules have been added for the social simulation layer:

1. **Social profile component** — Public-facing name and authored personality archetype. It does not infer protected traits or generate identity data.
2. **Relationship component** — Per-person relationship type, affinity and trust, with values clamped to -100..+100 and change events.
3. **Memory component** — Bounded event memory with participant IDs, tags, summaries, importance and simulation-minute timestamps.
4. **Emotion component** — Explicit emotion state and normalized intensity from 0 to 1, with change notifications.
5. **Habit component** — Authored daily habit windows, tolerance and strength; exposes the strongest habit due at a supplied minute of day.
6. **Family component** — Family links keyed by persistent person GUID, with authored kinship roles.
7. **Social event definition** — Data Asset for event identity, title, description and intended affinity/trust deltas. No automatic effect application is wired yet.
8. **Social event subsystem** — Bounded world event log for two participants, event ID and simulation-minute timestamp.
9. **Dialogue topic definition** — Data Asset for topic identity, player prompt and optional relationship tag requirement. No dialogue tree/content runner is included.
10. **Conversation component** — Minimal conversation lifecycle state with begin/end events and partner reference. No voice, text generation, line selection or distance-based interruption is implemented.

### NPC integration and Android-only workflow

The NPC base character now creates the social profile, relationship, memory, emotion, habit, family and conversation components by default, in addition to its existing identity, needs, schedule, navigation and employment components.

**Development workflow constraint:** The owner currently has Android only. Continue using browser-accessible GitHub/web workflows and source-level changes that can be reviewed from Android. Do not require a desktop PC, local Unreal Editor, local terminal or paid build service. Do not claim a native UE5 build, web build, APK or playable test unless a real build/test environment has actually run it. The repository now contains a separate browser-first runtime under web/niar/. The native UE5 C++ tree is retained as a separate technical/reference foundation and is not a claim that a web build exists.

### Limits and verification

The ten modules and NPC integration are **IMPLEMENTED as source, NOT COMPILED**. Social components are not yet connected to the existing SaveGame serializer, dialogue UI, animation/face rig, NPC utility AI, world event triggers or a complete relationship graph. The event definition's affinity/trust deltas are metadata only; callers must explicitly apply them through relationship APIs.


## Android browser runtime: first web implementation

**Owner workflow correction:** Development is performed with an Android phone and browser-based tools. The immediate runnable target is a browser game/runtime, not a workflow that requires a desktop Unreal Editor. The earlier native UE5 C++ source is retained as a separate technical/reference foundation; it is not the current phone-side build path.

A standalone browser prototype is available in `web/niar/`:

- `index.html` — mobile-first Vietnamese interface with responsive layout and touch controls.
- `app.js` — demo population, UI rendering, simulation loop, NPC actions and save/load controls.
- `styles.css` — responsive dark UI designed for phone screens.
- `core/EventBus.js` — lightweight event subscription and dispatch.
- `core/SimulationClock.js` — deterministic in-game day/time and adjustable simulation speed.
- `core/EntityRegistry.js` — runtime entity registry with snapshot/restore.
- `npc/NeedsSystem.js` — deterministic hunger, thirst, energy, social and hygiene changes.
- `npc/ScheduleSystem.js` — daily activity selection from simulation time and employment.
- `npc/RelationshipGraph.js` — pairwise affinity/trust values and relationship type.
- `npc/MemoryStore.js` — bounded episodic memory records.
- `npc/UtilityBrain.js` — local utility scoring and simple autonomous need recovery.
- `persistence/LocalSaveStore.js` — versioned browser localStorage persistence.
- `world/WorldRuntime.js` — composition root connecting the ten runtime modules.

### How to open from Android

Open the repository's `web/niar/index.html` in GitHub and use the Raw view only for source inspection; for execution, publish the repository through GitHub Pages with the site root configured to the repository root, then open the path `/web/niar/` on the Android browser. No build step or package installation is required for this vanilla JavaScript prototype.

The prototype demonstrates the runtime architecture, not the full NIAR MINE world. It currently has a small sample population, needs/schedule simulation, basic autonomous self-care actions and device-local saving. It does not yet contain the tower, 3D world, complete NPC AI, full dialogue, multiplayer, server sync, or production assets. Browser runtime source is **IMPLEMENTED, NOT YET VERIFIED ON A LIVE ANDROID DEVICE**.


## Android web runtime: NPC autonomy, conversations and community batch

This batch adds ten independent vanilla JavaScript modules and wires them into `WorldRuntime`:

1. **BehaviorPlanner** — ranks NPC actions from needs and time-of-day context, returning a reason and utility score.
2. **InteractionResolver** — resolves friendly chats, help, disagreement and short greetings into relationship and social-need outcomes.
3. **DialogueCatalog** — local authored Vietnamese dialogue lines grouped by topic. No LLM or paid API.
4. **DialogueEngine** — selects a deterministic line using topic and relationship context.
5. **ConversationSystem** — starts/ends paired conversations, records turns, updates trust/affinity and writes episodic memories.
6. **NPCPerceptionSystem** — finds nearby NPCs from their authored 2D simulation coordinates and sorts by distance.
7. **SocialNetworkAnalyzer** — summarizes closest connections into close, known and strained circles.
8. **CommunityGoalSystem** — tracks shared goals, individual contributions and completion.
9. **GroupActivitySystem** — creates group activities, manages capacity and membership, and completes activities.
10. **BehaviorDirector** — periodically selects an NPC, evaluates its needs, and initiates autonomous self-care or nearby social interaction.

The mobile UI now exposes nearby meetings, a basic conversation start/end action, relationship-circle counts, a community contribution goal and group-activity creation. The sample NPCs have illustrative 2D coordinates so proximity can be demonstrated; these are simulation coordinates, not a rendered 3D map.

The web runtime save payload now includes relationships, memories, community goals, group activities and active conversation snapshots.

### Limits and status

- Dialogue is a small authored local catalog, not generative dialogue, speech or voice.
- NPC perception uses simple 2D distance checks, not navigation, vision cones, occlusion or a 3D world.
- Autonomous behavior is a small utility-scoring prototype. It does not yet plan multi-step goals, move characters, reserve facilities or coordinate complex work.
- Social interactions use deterministic rule outcomes, not nuanced human psychology.
- Group activities and community goals are data/state systems; they do not yet create animated world events or physically move NPCs.
- The sample UI and modules are **IMPLEMENTED IN SOURCE, NOT DEVICE-TESTED**. No claim is made that GitHub Pages is enabled or that the site has been launched on Android.


## Android web runtime: everyday life, housing and economy batch

This batch adds ten browser-native modules and connects them to the web runtime:

1. **HousingSystem** — creates homes, defines capacity/rent/ownership fields, assigns residents and looks up a resident's home.
2. **HouseholdSystem** — forms households, manages members and tracks shared funds.
3. **HomeRoutineSystem** — schedules daily household chores such as cleaning, cooking, laundry and repairs.
4. **AppointmentSystem** — books NPC appointments and emits due events at the scheduled simulation time.
5. **NPCWalletSystem** — tracks NPC balances, income and expenses with guarded credit/debit operations.
6. **BudgetSystem** — stores daily spending limits and budget allocations.
7. **MarketSystem** — provides a local catalog, prices, stock and purchase transactions.
8. **ShoppingSystem** — stores per-NPC purchased item quantities and supports consumption.
9. **UtilityBillingSystem** — issues household utility bills and processes payment through NPC wallets.
10. **DailyLifeDirector** — coordinates daily routine events, appointment checks and once-per-new-day wage credits.

The browser UI now displays resident housing and wallet balances, home occupancy, and local market prices. Each NPC card includes a simple water purchase and appointment action. The demo seeds two homes, a small household, and a pair of recurring household chores.

The local save payload now includes homes, households, chores, appointments, wallets, budgets, market stock, shopping inventories and bills. Older saves without housing data retain the default sample homes.

### Limits and status

- Rent, utility billing and household shared funds have data models, but automatic monthly rent collection and household bill splitting are not implemented yet.
- Wages are a prototype daily credit for NPCs with a job, not a full employer/payroll contract.
- Market stock and prices are local simulation values, not connected to a real economy or server.
- Appointment due events and chore reminders do not yet cause physical NPC navigation or animated completion.
- The current purchase UI exposes water only; other catalog items are available to the runtime API.
- Modules and UI are **IMPLEMENTED IN SOURCE, NOT DEVICE-TESTED**. GitHub Pages deployment remains unverified.


## Android web runtime: careers, employment and workforce batch

Ten independent career modules have been added under `web/niar/career/` and integrated through `CareerDirector`:

1. **JobCatalog** — local job definitions, sectors, required skills, shift times, salary and position limits.
2. **SkillSystem** — per-NPC communication, technical, creativity, leadership and service skills.
3. **EmploymentSystem** — job contracts, hiring, termination, position capacity and contract updates.
4. **WorkScheduleSystem** — tracks shift windows and emits events only when an employee enters or leaves a shift.
5. **AttendanceSystem** — daily clock-in/clock-out records and worked-minute totals.
6. **PayrollSystem** — salary ledger and one salary payment per employee per workday.
7. **PerformanceSystem** — performance scores from completed shifts.
8. **PromotionSystem** — promotion eligibility review and persistent title/salary updates.
9. **TrainingSystem** — multi-day skill courses and course completion rewards.
10. **RecruitmentSystem** — job applications, skill qualification and hiring decisions.

The supporting `CareerDirector` coordinates shift transitions, attendance, end-of-day payroll, workday counts and training progress. The demo roster now starts with three sample contracts. NPC cards show contract, salary and workday count, with controls for applying to a suitable job, enrolling in training and requesting promotion. The career overview reports active contracts, training courses and recorded salary payments.

The career state is included in local saves: skills, contracts, attendance, payroll ledger, performance, training, applications and director shift state. Generic daily wage credits were removed from the life director to prevent duplicate salary payments alongside payroll.

### Limits and status

- Job catalog, wages and performance values are illustrative local simulation data, not a live labor market.
- Hiring is an immediate local qualification decision, not a multi-stage interview or employer simulation.
- Attendance is driven by simulation time; it does not yet move NPCs through a workplace or model breaks, overtime, leave or absences.
- Salary is paid after the corresponding workday is closed by the next simulation day. No tax, insurance, employer cash-flow or salary negotiation system is included.
- Promotion is a simple threshold check; training currently grants a fixed skill increase on completion.
- Career modules and UI are **IMPLEMENTED IN SOURCE, NOT DEVICE-TESTED**. JavaScript syntax parsing was performed on the new career modules, runtime and app entrypoint; this does not verify browser execution or GitHub Pages deployment.


## Android web runtime: transport and mobility batch

Ten transport modules have been added under `web/niar/transport/` and connected to `WorldRuntime`:

1. **VehicleRegistry** — registers vehicles and tracks availability, type, fuel and status.
2. **VehicleOwnershipSystem** — assigns personal vehicles to NPC owners.
3. **TransitNetwork** — defines public transport stops and ordered routes.
4. **BusStopSystem** — finds nearby stops and validates NPC boarding requests.
5. **BusServiceSystem** — dispatches buses and advances them along route stops as simulation minutes pass.
6. **TaxiDispatchSystem** — assigns the nearest available taxi and records trip completion.
7. **RoutePlanner** — finds a shortest path through a small weighted road graph.
8. **TrafficFlowSystem** — tracks road-segment occupancy and free/busy/congested states.
9. **ParkingSystem** — manages parking capacity, parking and release.
10. **CommuteDirector** — plans NPC home-to-work routes and records departure/arrival state.

The demo seeds one bus, two taxis, three public-transport stops, one bus route, a small road graph, one road traffic sample and one parking lot. The Android web UI now displays a transport overview, offers a bus dispatch control, and adds NPC actions for commute planning, arrival and taxi requests. Transport state is included in local saves.

### Limits and status

- The road graph is a small abstract node network, not a geographic map or turn-by-turn navigation engine.
- Commute planning currently sets a planned route and a separate manual arrival action; it does not animate movement along road segments or calculate realistic travel time.
- Bus progress advances one stop per simulation minute, but passenger capacity, fares, timetables and vehicle movement animation are not implemented.
- Taxi assignment and completion are state transitions; there is no animated pickup, fare calculation or route simulation.
- Vehicle ownership, traffic occupancy and parking are available through runtime APIs, but do not yet have full management screens or an autonomous traffic simulation.
- Public transport stops are local simulation coordinates, not real-world locations.
- JavaScript syntax parsing passed for the ten transport modules, the runtime and the app entrypoint. This does not constitute browser integration testing. The transport batch is **IMPLEMENTED IN SOURCE, NOT DEVICE-TESTED** and GitHub Pages deployment remains unverified.


## Android web runtime: urban infrastructure batch

Ten independent browser-native modules have been added under `web/niar/infrastructure/` and connected to `WorldRuntime`:

1. **RoadNetwork** — road nodes and segments, lane/speed metadata, closures, occupancy and congestion-weighted neighbor costs.
2. **PedestrianNetwork** — sidewalk/crosswalk paths and shortest accessible walking routes.
3. **TrafficSignalSystem** — timed signal phases with current phase and remaining-time queries.
4. **IntersectionSystem** — intersection metadata and per-approach vehicle queues.
5. **BridgeTunnelSystem** — bridge/tunnel capacity, load, condition, risk inspection and repair.
6. **PowerGridSystem** — local generation/consumer records and priority-based power allocation.
7. **WaterSupplySystem** — reservoir capacity, consumer demand, priority-based distribution and replenishment.
8. **DrainageSystem** — drainage zones, rainwater load, runoff and flood-risk states.
9. **WasteManagementSystem** — waste-bin fill levels, collection routes and collection records.
10. **InfrastructureDirector** — advances signal timing and drainage runoff with simulation time and periodically emits utility reports.

The mobile page now shows road and pedestrian network counts, the current signal phase, electricity and water supply versus demand, drainage risk, and waste volume. A sanitation control runs the sample collection route. The runtime seeds a small illustrative road junction, signal, bridge, power and water network, drainage zones and two waste bins. All infrastructure state is included in local browser saves; older saves retain the seeded defaults when these fields are absent.

### Limits and status

- Roads and pedestrian paths are abstract simulation graphs, not a geographic city map or live navigation service.
- Signal phases advance with simulation time; vehicle queues are managed as data and are not yet connected to signal phases or animated traffic movement.
- Intersection queue servicing is manual; lane turning rules, pedestrian signal crossings and roundabout yielding are not simulated.
- Bridge/tunnel load and condition are authored state values; there is no structural physics, engineering assessment or automatic wear model.
- Power and water allocation are local priority-based ledgers, not electrical hydraulics simulations or connections to real utilities.
- Drainage is a simplified capacity/runoff model; rainfall is not yet generated by the weather system.
- Waste collection is a local route action; there are no trucks, workers, schedules, recycling streams or landfill simulation.
- These modules and UI are **IMPLEMENTED IN SOURCE, NOT DEVICE-TESTED**. No live Android execution or GitHub Pages deployment is claimed.


## Android web runtime: public services and civic life batch

Ten independent browser-native modules have been added under `web/niar/services/` and connected to `WorldRuntime`:

1. **PublicFacilityRegistry** — public facilities, opening state, capacity and simple visitor bookings.
2. **HealthcareSystem** — clinic records, care intake queue, severity metadata and staff-gated treatment.
3. **EducationSystem** — local course catalog, capacity-limited enrollment and day-based progress/completion.
4. **EmergencyServiceSystem** — emergency stations, typed response units, incident reports, dispatch and resolution.
5. **FireSafetySystem** — facility inspection records and reported fire hazards.
6. **PublicSafetySystem** — patrol-area records and public safety reports with review status.
7. **CivicRequestSystem** — resident submissions for local service issues, priority, workflow status and resolution notes.
8. **PermitSystem** — local permit applications and approve/reject decisions.
9. **PublicServiceDirectory** — searchable directory entries linked to public facilities.
10. **CityServicesDirector** — advances education course progress when the simulation crosses into a new day.

The runtime seeds a small community clinic, school, civic hall, emergency station with medical/fire/police response units, a patrol, and one digital-literacy course. The mobile UI now shows public-service activity and exposes demo actions for health intake/treatment, course enrollment, a sample medical emergency dispatch, and a civic cleanliness report. Service state is part of local browser saves, including facilities/bookings, health cases, courses, emergency units/incidents, inspections, patrols/reports, civic requests, permits and the directory.

### Limits and status

- These are local game systems, not real medical, police, fire, emergency dispatch or government services. The demo emergency button only creates and dispatches a fictional in-game incident.
- Healthcare stores severity labels and processes a queue; it does not diagnose, prescribe or provide clinical triage.
- Education course progress is a simple day-based counter and does not model teachers, classrooms, learning outcomes or assessments.
- Emergency units change dispatch state but do not navigate, travel, animate or calculate response time.
- Fire inspection and hazard records are manual; there is no fire spread, smoke, evacuation or firefighting simulation.
- Patrols and public-safety reports are administrative records, not law-enforcement behavior or real incident reporting.
- Civic requests and permits have workflow states but no authentication, legal validation, real fees, government integration or actual approvals.
- The sample directory and facilities are fictional data.
- Modules and UI are **IMPLEMENTED IN SOURCE, NOT DEVICE-TESTED**. No live Android execution or GitHub Pages deployment is claimed.


## Android web runtime: commerce and business batch

Ten independent browser-native modules have been added under `web/niar/commerce/` and connected to `WorldRuntime`:

1. **BusinessRegistry** — local businesses, type, location, opening status, staff list, cash and reputation.
2. **InventorySystem** — item stock records with validated stock-in and stock-out operations.
3. **SupplyChainSystem** — supplier orders, delivery status and inventory receipt.
4. **StoreSystem** — retail sales, stock validation, sales history and business cash updates.
5. **RestaurantSystem** — customer orders and a received/preparing/ready/served lifecycle.
6. **HotelSystem** — room inventory, availability, reservations, check-in and check-out.
7. **ManufacturingSystem** — input recipes, material consumption and output production.
8. **ContractSystem** — business agreements, dual-party signatures and completion state.
9. **CustomerServiceSystem** — customer support tickets, priority and resolution.
10. **CommerceDirector** — day-boundary commerce summaries and business activity events.

The demo seeds a convenience shop, restaurant, hotel, supplier, inventory stock, two hotel rooms, a meal-packing recipe and a supplier agreement. The mobile UI displays business activity and inventory, and exposes demo actions for retail sales, restaurant orders, hotel bookings, supply delivery, production and support tickets. Commerce data is included in local browser saves and restore paths preserve seeded defaults for older saves.

### Limits and status

- All companies, prices, stock quantities, contracts and hotel rooms are fictional local game data, not live businesses or market prices.
- Retail sales update business cash and stock, but do not debit an NPC wallet or calculate tax, profit, expenses or accounting statements.
- Restaurant orders have a state lifecycle but no kitchen workers, cooking duration, ingredient consumption, table seating or NPC payment flow.
- Hotel reservations manage room availability and booking totals; the demo does not yet charge guests, handle dates, calculate occupancy by calendar night or enforce check-in times.
- Supply delivery is a manual local action; there are no vehicles, supplier production schedules, shipping costs, delays or logistics routing.
- Manufacturing consumes recipe inputs and creates outputs immediately on completion; there is no machinery, production time, quality control or factory workforce simulation.
- Contracts and customer support are local workflow records, not legally binding agreements or connected customer-service channels.
- Modules and UI are **IMPLEMENTED IN SOURCE, NOT DEVICE-TESTED**. Syntax checks do not prove full browser integration, Android execution or GitHub Pages deployment.


## Android web runtime: environment and ecology batch

Ten browser-native modules have been added under `web/niar/environment/` plus the world director:

1. **WeatherSystem** — local weather state, temperature, humidity, wind, cloud cover and rainfall.
2. **DayNightSystem** — day phase, sun-angle estimate and darkness state derived from simulation time.
3. **PlantEcologySystem** — plant health, growth and weather-sensitive water stress.
4. **AnimalSystem** — habitat populations, food reserve and simplified health state.
5. **SeasonSystem** — four abstract 90-day seasons within a 360-day simulation year.
6. **BiomeSystem** — named urban and wetland zones with vegetation and biodiversity scores.
7. **WaterBodySystem** — river/lake volume, capacity and simplified water-quality/pollution values.
8. **AirQualitySystem** — emission sources and illustrative AQI-like zone readings with wind dispersion.
9. **NoiseSystem** — decibel source aggregation and simplified zone noise classification.
10. **WorldEcologyDirector** — hourly coordination of environment and ecology updates.

The demo seeds an urban center and riverside wetland, example trees, birds and fish populations, a river and lake, plus traffic/industry air and noise sources. The environment dashboard displays weather, day phase, season, plant/animal counts, water quality, air readings and noise. A button cycles through sample weather states. Ecology data and director state are included in local save/restore.

### Limits and status

- Weather, day/night, seasons, biomes, water, air and noise are abstract local simulation values, not forecasts or real sensor readings.
- Daylight is a simplified time-of-day curve, not astronomical sun positioning or dynamic rendered lighting.
- Seasons use a fictional 360-day calendar; they do not model a specific real-world climate.
- Plant growth and animal health are simple hourly rules. There is no pathfinding, reproduction, food-web simulation, disease model or animated wildlife.
- Water volume and pollution are illustrative counters, not fluid dynamics, hydrology or water-safety measurements.
- AQI-like values and noise aggregation are gameplay indicators, not regulatory measurements or public-health guidance.
- Biomes are named data zones; no terrain mesh, procedural landscape, river geometry or 3D vegetation rendering is included.
- Modules and UI are **IMPLEMENTED IN SOURCE, NOT DEVICE-TESTED**. Syntax checks do not prove full browser integration, Android execution or GitHub Pages deployment.


## Android web runtime: city building and planning batch

Ten browser-native modules have been added under `web/niar/building/` plus the city planning director:

1. **BuildingRegistry** — building records, type, zoning, floors, capacity, condition and status.
2. **BuildingConstructionSystem** — project creation, work progress and operational completion.
3. **BuildingUpgradeSystem** — floor and capacity upgrades for operational buildings.
4. **ArchitectureStyleSystem** — modern, tropical, classic and industrial style presets.
5. **InteriorSystem** — room records attached to buildings.
6. **FurniturePlacementSystem** — lightweight room furniture coordinates and rotation.
7. **BuildingDamageSystem** — condition loss, damage records and unsafe status at zero condition.
8. **BuildingMaintenanceSystem** — scheduled maintenance jobs and condition restoration.
9. **ZoningSystem** — zone type, area, density and height constraints.
10. **CityPlanningDirector** — validates planning requests and emits daily city planning events.

The demo seeds residential and commercial zones, two operational buildings, one sample interior room and a sofa. The mobile dashboard shows building counts, construction projects, zoning areas, condition and interior item totals. Demo actions can plan a sample building, start/advance construction, upgrade an operational building and run maintenance. Building and planning state is included in local save/restore.

### Limits and status

- Buildings and rooms are data records; no 2D/3D building meshes, floor plans, walkable interiors, collision or camera navigation are rendered.
- Construction is progress-counter based; cost is recorded but not charged to a city budget, and there are no workers, materials, permits or construction animations.
- Upgrade changes floor/capacity counters only; it does not recalculate structural loads, utilities, rent or population.
- Architecture styles are metadata presets, not procedural geometry or rendered material sets.
- Furniture positions are local room coordinates only; no collision, snapping, placement preview or drag-and-drop editor exists yet.
- Maintenance restores a simplified condition score; it does not consume resources or simulate contractors.
- Zoning validation is a lightweight rule set, not a legal planning-code or geospatial parcel engine.
- Modules and UI are **IMPLEMENTED IN SOURCE, NOT DEVICE-TESTED**. Syntax checks do not prove full browser integration, Android execution or GitHub Pages deployment.


## Android web runtime: interactive world map batch

Ten browser-native modules now provide the first interactive 2D map foundation:

1. **WorldCoordinateSystem** — screen/world/tile coordinate conversion and distance helpers.
2. **TileGridSystem** — editable tile grid with terrain, zone, water and walkability metadata.
3. **TerrainSystem** — terrain painting and tile description.
4. **ObjectPlacementSystem** — place/remove map objects with occupied-tile checks.
5. **CameraController** — pan, zoom-at-point and camera state.
6. **PathfindingSystem** — four-direction A* pathfinding across walkable tiles.
7. **MapInteractionSystem** — inspect/select map tiles and interaction modes.
8. **WorldMapSystem** — seed a small demonstration map with roads, water, park and objects.
9. **WorldStreamingSystem** — track the tile window around the current camera.
10. **WorldMapDirector** — update visible/loaded tile-window state.

The runtime integrates map data with local save/restore. A responsive canvas is included in the mobile interface, with touch drag panning, tile selection, zoom controls and a sample route-finding action. It displays terrain colors, map objects and resident markers.

### Limits and status

- The current map is a small 24 × 16 tile demo, not a real geographic map or an unlimited procedural world.
- Canvas drawing is a basic 2D visualization; there are no spritesheets, animation system, lighting, collision physics, building interiors or 3D rendering.
- NPC markers are illustrative positions; NPCs do not yet autonomously navigate the map using A*.
- Streaming tracks a logical tile window; it does not download assets or dynamically generate/unload large world chunks.
- Pathfinding uses four-direction movement and simple blocked-tile checks; no diagonal movement, terrain costs, traffic rules or multi-agent avoidance.
- Map objects and the building registry are separate data systems; they are not yet automatically synchronized.
- Modules and UI are **IMPLEMENTED IN SOURCE, NOT DEVICE-TESTED**. Syntax checks do not prove full browser integration, Android execution or GitHub Pages deployment.


## Android web runtime: NPC movement and world simulation batch

Ten additional modules connect residents to the tile map:

1. **NPCNavigationSystem** — creates and tracks tile-based NPC routes using the A* pathfinder.
2. **NPCMovementSystem** — advances residents along routes using simulation-frame time.
3. **NPCAnimationSystem** — tracks idle/walking states and simple animation-frame phases.
4. **NPCSpatialIndex** — indexes resident positions into spatial buckets for nearby queries.
5. **CollisionSystem** — checks walkable terrain, blocking map objects and nearby residents.
6. **InteractionPointSystem** — registers named destination points such as home, work, park and plaza.
7. **BuildingMapLinkSystem** — links selected building records to map objects and interaction points.
8. **NPCDestinationSystem** — assigns and rotates residents between available destination points.
9. **CrowdSimulationSystem** — coordinates spatial updates, movement, animation states and crowd events.
10. **WorldSimulationDirector** — composes the systems and exposes movement/navigation state to the runtime.

The runtime now updates NPC navigation during simulation frames and saves/restores routes, movement accumulators, animation state, destination assignments, interaction points and building-map links. The map panel displays walking residents and provides a control to send the nearest resident to the selected walkable tile.

### Limits and status

- Movement currently advances in whole-tile steps; the walking animation state is metadata and a simple visual marker, not a full sprite animation.
- Residents can be routed to map tiles and seeded interaction points; destination selection is a simple demo rotation, not a full schedule/needs-aware decision system.
- Collision checks are tile/object and nearby-resident checks, not a continuous physics engine; dense crowds can still require better path reservation and avoidance.
- Building-map links are explicit records and do not yet synchronize building placement, construction completion or interiors automatically.
- Interaction points are abstract map coordinates; NPCs do not yet open doors, enter buildings, use furniture or execute location-specific activities.
- NPC movement is integrated into the browser runtime but **NOT DEVICE-TESTED**. Syntax checks do not prove full browser integration, Android execution or GitHub Pages deployment.


## Android web runtime: NPC actions, building entry and interior activities batch

Ten more independent modules extend the resident simulation into building interiors:

1. **NPCActionSystem** — queues and tracks resident actions.
2. **ObjectInteractionSystem** — resolves interactions with placed objects.
3. **DoorSystem** — registers doors and tracks open, closed and locked states.
4. **BuildingEntranceSystem** — maps outdoor entrance points to building and room records.
5. **InteriorNavigationSystem** — finds simple grid routes inside rooms and advances residents along them.
6. **FurnitureInteractionSystem** — validates nearby furniture use and applies simple needs recovery.
7. **AnimationController** — tracks short action animation states.
8. **PhysicsWorldSystem** — provides a lightweight velocity/body simulation foundation.
9. **TriggerZoneSystem** — detects residents entering and leaving world-coordinate trigger zones.
10. **ActivitySimulationDirector** — coordinates entry requests, doors, interior navigation, furniture use, animation, physics and triggers.

The browser UI now lets a resident walk to the sample apartment entrance, enter the living room, move to the sofa, use it to recover energy, and leave the building. A small 8 × 6 room view displays the sofa and residents currently inside. Activity state, door state, entrance definitions, pending entry requests and interior routes are included in local save/load.

### Limits and status

- Only the sample apartment entrance and living room are wired into the demonstration. Other buildings do not yet have generated doors, rooms or walkable interiors.
- Interior movement is discrete tile stepping on a small abstract grid. It is not a 3D walkable floor plan, and room furniture is represented by simple shapes.
- Furniture effects are illustrative needs adjustments, not detailed animations or full object-specific activity workflows.
- The physics module is a lightweight body/velocity foundation and is not yet connected to a full collision solver, rigid-body simulation or map movement.
- Trigger zones currently observe outdoor world positions; interior-specific trigger logic is still basic.
- The action queue and animation controller are foundations; most resident activities are still explicit UI actions rather than a fully autonomous action planner.
- JavaScript syntax and integration structure were checked. This does **NOT** establish live browser execution, Android device testing or GitHub Pages deployment.


## Android web runtime: autonomous NPC intelligence and life simulation batch

Ten new modules add a rule-based autonomy layer:

1. **NPCGoalSystem** — stores active, completed and cancelled resident goals with priorities.
2. **NPCDecisionSystem** — scores possible actions using needs, personality, emotions, time context and recent memories.
3. **NPCPersonalitySystem** — stores six bounded personality traits per resident.
4. **NPCEmotionSystem** — tracks happiness, stress, anger, sadness and confidence with gradual changes.
5. **NPCRoutinePlanner** — derives a simple daily routine from the simulation clock and employment status.
6. **NPCActivityPlanner** — translates selected decisions into local activity and needs updates.
7. **NPCMemoryRecallSystem** — searches recent memories by keyword and importance.
8. **NPCConflictSystem** — detects close-range conflict conditions when nearby residents are highly stressed.
9. **NPCAutonomySystem** — periodically makes decisions for residents while respecting simulation time and its enabled state.
10. **LifeSimulationDirector** — coordinates the systems and persists goals, traits, emotions, routines, conflict cooldowns and autonomy state.

The runtime now runs the life director during simulation frames. The UI exposes an autonomy on/off control and a goal-creation action, and resident cards display a compact mood, stress, sociability and active-goal summary. New state is included in local save/load. Existing residents receive default personality and emotion profiles automatically.

### Limits and status

- This is a deterministic, rule-based decision system, not a trained language model or human-level AI.
- Personality traits currently influence decision scores but do not yet produce deep dialogue style, long-term personality growth or complex social consequences.
- Routine planning is a simple time-of-day template; it does not yet dispatch residents through complete work, commute, home and leisure itineraries.
- Autonomous self-care currently adjusts needs locally. It does not yet require the NPC to find a sink, kitchen, bed or other physical resource.
- Goal completion is action-based and simplified; long-running multi-step goals and dependency graphs are not implemented.
- Emotion and conflict values are illustrative simulation variables, not psychological assessments.
- JavaScript syntax and integration structure were checked. This does **NOT** establish live browser execution, Android device testing or GitHub Pages deployment.


## Android web runtime: social life simulation batch

Ten new modules expand NPC relationships and personal histories:

1. **NPCFamilySystem** — creates families and manages membership and roles.
2. **NPCMarriageSystem** — marriage and divorce records, gated by relationship affinity and trust.
3. **NPCFriendshipSystem** — friendship progression and relationship labels.
4. **NPCRomanceSystem** — dating records for adult NPCs, gated by affinity and trust.
5. **NPCConversationMemory** — archives conversation lines and supports retrieval by pair.
6. **NPCSocialReputation** — tracks positive and negative reputation changes.
7. **NPCEventSystem** — stores personal life events with simulation timestamps.
8. **NPCLifeMilestoneSystem** — records unique milestones such as first friend, first date and marriage.
9. **NPCGroupDynamics** — estimates group cohesion from pairwise relationships.
10. **SocialLifeDirector** — coordinates social systems and saves/restores their state.

The social director is integrated into the existing life simulation director and runtime save data. The interface now includes actions to strengthen a friendship, start a date when eligibility requirements are met, and create a family group. Resident cards show friendship count, family membership, relationship status and reputation.

### Limits and status

- Family membership is currently a social grouping record, not a full genealogy tree; parentage, children, inheritance and family finances are not implemented.
- Marriage and dating are state records. They do not yet create wedding events, shared housing, pregnancy, children or partner-specific daily routines.
- Dating requires both NPCs to be adults, with minimum relationship affinity and trust. Repeated friendship actions can build those thresholds.
- Conversation memory stores generated dialogue lines and pair history; it does not yet change dialogue using a semantic understanding of past conversations.
- Reputation and group cohesion are simplified numerical models.
- The interface's current social actions use the first two residents in the roster as a demo pair.
- JavaScript syntax and structural integration checks were run. This does **NOT** establish live browser execution, Android device testing or GitHub Pages deployment.


## Android web runtime: life cycle, generations and NPC population cap

Ten new modules add a multi-generation life-cycle foundation:

1. **NPCAgingSystem** — advances resident age by one year per 365 simulation days.
2. **NPCBirthSystem** — creates newborn residents from valid adult parents and adds parent-child relationships.
3. **NPCChildDevelopment** — tracks simplified learning, social and care development.
4. **NPCParentingSystem** — records parent-provided care, affection and education.
5. **NPCEducationProgression** — enrolls eligible residents and advances educational programs.
6. **NPCLifeStageSystem** — assigns infant, toddler, child, teen, young adult, adult, senior and elder stages.
7. **NPCInheritanceSystem** — distributes a deceased resident's simple entity-money balance to eligible relatives.
8. **NPCDeathSystem** — records death and triggers inheritance settlement.
9. **NPCLegacySystem** — preserves a compact summary of a resident's recent memories.
10. **LifeCycleDirector** — coordinates aging, child development, life stages, death, inheritance and legacy.

### Hard NPC population limit

- The project enforces a hard maximum of **1,000 NPC entities in total** in EntityRegistry, not only in the birth button.
- NPCBirthSystem checks the same cap before creating a newborn.
- Deceased NPC records remain in the registry as history and still count toward the 1,000-NPC total.
- WorldRuntime.getNPCPopulation() reports living, deceased and remaining capacity.
- The browser UI shows population usage and disables the birth action when capacity is full.
- The cap applies to every normal EntityRegistry.add() call, including NPCs marked deceased, so other gameplay systems cannot bypass it by creating NPC entities directly.

### Limits and status

- Aging is intentionally accelerated: one simulated year equals 365 in-game days. This is not tied to real-world time.
- Death currently occurs automatically at age 100; manual death events are also supported by the death system.
- Child development, parenting and education are simplified progress records, not full school or caregiver simulations.
- Inheritance currently distributes the entity's money field; it is not yet connected to every wallet, property, business or household asset.
- Family lineage is stored as parent IDs and family membership, not a complete legal genealogy model.
- JavaScript syntax and integration structure were checked. This does NOT establish live browser execution, Android device testing or GitHub Pages deployment.


## Android web runtime: city population management (Batch 17)

Ten independent modules extend the life-cycle foundation into a small city-population manager:

1. **NPCPopulationManager** — total, living, deceased, active and hibernated counts; age bands and declared gender categories.
2. **NPCSpawnSystem** — creates residents with district, age, needs and starting position, subject to the global cap.
3. **NPCDespawnSystem** — hibernates and wakes NPCs without deleting their persistent identity or history.
4. **NPCDemographicSystem** — reports age bands and residents grouped by district; gender is only counted when explicitly declared.
5. **NPCMigrationSystem** — records district-to-district moves.
6. **NPCHousingDemandSystem** — estimates occupied capacity, unhoused residents and housing shortage.
7. **NPCUnemploymentSystem** — tracks adult employment status using the existing employment registry.
8. **NPCHealthSimulation** — calculates an illustrative wellness/risk indicator from simulated needs; not medical diagnosis.
9. **NPCDeathStatistics** — reports deceased population, average recorded age at death and recorded causes.
10. **PopulationSimulationDirector** — coordinates population reporting and daily updates.

### Runtime integration

- WorldRuntime exposes `population` for spawn, hibernation, migration, demographics, housing demand, unemployment, health and death statistics.
- The population dashboard shows the 1,000-entity cap, age distribution, housing demand and unemployment count.
- UI controls add a resident, move a resident between sample districts, hibernate/wake a resident and create a newborn.
- Hibernated NPCs remain stored and count toward the global 1,000 cap, but are skipped by need decay, daily wallet processing, autonomy and social behavior. This is a lightweight simulation pause, not deletion or full entity streaming.
- Population module state is included in save/load.

### Limits and status

- The global cap remains 1,000 NPC entities total, including deceased and hibernated records.
- District migration changes a district label; it does not yet relocate housing, work contracts or physical map coordinates unless a position is explicitly supplied.
- Housing demand is an estimate based on registered homes and resident assignments. It does not auto-build homes.
- Unemployment is a simplified adult employment count; it does not model labor-force participation or job-search duration.
- Wellness is a toy simulation indicator, not medical advice or clinical health modeling.
- Spawned residents use generated demo defaults; no procedural names, detailed biographies or full 1,000-agent performance benchmark has been verified.
- JavaScript syntax and integration structure were checked. This does **NOT** establish live browser execution, Android device testing or GitHub Pages deployment.


## Android web runtime: resident identity and lifestyle profiles (Batch 18)

Ten independent modules add richer identity and daily-life profiles to residents:

1. **NPCPersonalityGenerator** — deterministic personality trait generation for repeatable resident profiles.
2. **NPCBiographySystem** — origin, short biography and bounded life-story chapters.
3. **NPCPreferenceSystem** — personal preferences for food, music, activities, social style and home style.
4. **NPCHobbySystem** — hobby lists and practice-based hobby skill progression.
5. **NPCDailyNeedsPlanner** — a preference-aware illustrative daily activity plan.
6. **NPCRelationshipCompatibility** — estimates compatibility from personality, shared preferences and trust.
7. **NPCHouseholdFormation** — suggests nearby household candidates and can form a family/household record.
8. **NPCCommunityParticipation** — records group participation through the existing group activity system.
9. **NPCLifeStoryGenerator** — composes a compact profile summary from biography, hobbies and relationships.
10. **NPCProfileDirector** — coordinates profiles and exposes a single integrated entry point.

### Runtime integration

- LifeSimulationDirector owns `profiles` and initializes personality, preferences and biography records for living NPCs.
- Profile state (biographies, preferences, hobbies, daily plans and community participation) is included in the existing life snapshot and local save/load.
- Access profile APIs through `world.life.profiles`, including `personalityGenerator`, `biographies`, `preferences`, `hobbies`, `dailyPlans`, `compatibility`, `householdFormation`, `participation` and `stories`.
- The existing 1,000-NPC hard cap is unchanged. Profile records belong to existing NPC entities and do not create extra NPCs.

### Limits and status

- Personality and preference generation use deterministic local rules, not generative AI or real personal data.
- Daily plans are suggestions; they do not yet automatically drive navigation or execute every activity.
- Compatibility is a heuristic, not a prediction of real relationships.
- Household formation creates a family record and can assign both members to a selected home when capacity allows; it does not merge finances or transfer property.
- Biography chapters must be added by gameplay events; the life-story output is a structured summary, not long-form narrative generation.
- Group participation uses the existing group membership API and is limited by each group's configured capacity.
- Source integration has been committed. No live Android device test, production performance benchmark or GitHub Pages deployment is claimed.


## Android web runtime: Batch 19 social expression and emotional foundations (in progress)

Batch 19 preserves the original ten planned social-interaction modules and expands the batch toward 50 total modules. The first implementation slice adds five distinct supporting modules:

1. **NPCMoodDynamicsSystem** — applies event-driven mood changes and gradually returns emotional values toward a resident baseline.
2. **NPCEmotionalMemorySystem** — records bounded emotional-event memories per existing NPC and can recall them by emotion.
3. **NPCMoodTriggerSystem** — maps named simulation events to mood effects without hard-coding those effects into dialogue or interaction code.
4. **NPCEmotionalRegulationSystem** — provides bounded calm-down, encouragement and comfort actions.
5. **NPCSocialSignalSystem** — lets one NPC observe another NPC's current posture, gaze, movement and active gesture.

Three modules from the original ten-module plan have also been created as foundational pieces: **NPCEmotionExpressionSystem**, **NPCGestureSystem** and **NPCBodyLanguageSystem**. These are part of the original ten, not counted among the 40 additions.

### Runtime integration

- LifeSimulationDirector now owns and ticks the mood dynamics system.
- Emotion expression and body-language state are evaluated for existing NPCs during life-simulation ticks.
- Mood triggers, emotional regulation, gestures and social signals are exposed through the life director.
- New module state is included in the life snapshot and restore path.
- These systems attach data to existing NPC IDs; they do not spawn NPC entities or change the hard 1,000-NPC population cap.

### Limits and status

- Mood, expression, gesture and body-language outputs are lightweight simulation state, not rendered facial animation, voice acting or natural-language understanding.
- Emotional memories are bounded per NPC and are stored as simulation events.
- No live Android device test, production performance benchmark or GitHub Pages deployment is claimed.


## Android web runtime: Batch 19 — 50 social behavior modules

Batch 19 retains its original ten modules (01–10) and adds forty new modules (11–50). All 50 are implemented as separate JavaScript modules under `web/niar/npc/` and are registered by `LifeSimulationDirector` in `this.batch19`. The examples below are illustrative scenarios using the existing NPC ID namespace; they do not create 50 new residents.

| # | Module | Responsibility | Example |
|---:|---|---|---|
| 1 | **NPCEmotionExpressionSystem** | Chuyển trạng thái cảm xúc thành nét mặt. | NPC 1 vui nên biểu cảm mỉm cười. |
| 2 | **NPCGestureSystem** | Quản lý cử chỉ. | NPC 2 vẫy tay chào NPC 3. |
| 3 | **NPCBodyLanguageSystem** | Tư thế, ánh mắt và khoảng cách. | NPC 4 căng thẳng nên đứng khép người. |
| 4 | **NPCVoiceProfileSystem** | Hồ sơ chất giọng mô phỏng. | NPC 5 có giọng chậm và trang trọng. |
| 5 | **NPCAdvancedDialogueSystem** | Tạo phản hồi hội thoại theo ngữ cảnh cảm xúc. | NPC 6 trả lời ngắn khi đang căng thẳng. |
| 6 | **NPCConversationTopicSystem** | Sở thích chủ đề trò chuyện. | NPC 7 thích nói về công nghệ. |
| 7 | **NPCRumorSystem** | Lưu tin đồn và độ tin cậy. | NPC 8 nghe một tin đồn về NPC 9. |
| 8 | **NPCSecretSystem** | Lưu bí mật và người biết bí mật. | NPC 10 giữ riêng một bí mật. |
| 9 | **NPCTrustEvolutionSystem** | Tiến triển mức độ tin tưởng. | NPC 11 tăng tin tưởng sau khi được giúp đỡ. |
| 10 | **NPCSocialInteractionDirector** | Điều phối một lượt tương tác xã hội. | NPC 12 chọn trò chuyện với NPC 13. |
| 11 | **NPCMoodDynamicsSystem** | Tâm trạng biến đổi và hồi phục theo thời gian. | NPC 14 vui sau một sự kiện tích cực. |
| 12 | **NPCEmotionalMemorySystem** | Ghi nhớ sự kiện gắn với cảm xúc. | NPC 15 nhớ lần NPC 16 giúp mình. |
| 13 | **NPCMoodTriggerSystem** | Kích hoạt tâm trạng theo sự kiện. | NPC 17 buồn khi bị hủy cuộc hẹn. |
| 14 | **NPCEmotionalRegulationSystem** | Điều hòa cảm xúc. | NPC 18 bình tĩnh lại sau khi nghỉ ngơi. |
| 15 | **NPCSocialSignalSystem** | Quan sát tín hiệu xã hội. | NPC 19 nhận thấy NPC 20 đang né ánh mắt. |
| 16 | **NPCVoiceStyleDynamicsSystem** | Điều chỉnh nhịp và sắc thái giọng theo tâm trạng. | NPC 21 nói chậm khi buồn. |
| 17 | **NPCSpeechPatternSystem** | Thói quen diễn đạt và độ dài câu. | NPC 22 thường nói trực tiếp, ngắn gọn. |
| 18 | **NPCDialogueContextSystem** | Giữ ngữ cảnh hội thoại gần nhất. | NPC 23 nhớ các câu vừa trao đổi. |
| 19 | **NPCDialogueResponseSystem** | Xếp hạng ý định phản hồi. | NPC 24 chọn xin lỗi khi người đối diện đang giận. |
| 20 | **NPCConversationTurnSystem** | Luân phiên người nói. | NPC 25 nhường lượt cho NPC 26. |
| 21 | **NPCConversationTopicMemory** | Ghi nhớ chủ đề từng trao đổi giữa hai NPC. | NPC 27 không lặp lại chủ đề vừa nói với NPC 28. |
| 22 | **NPCSmallTalkSystem** | Gợi ý câu chuyện xã giao. | NPC 29 hỏi thăm ngày hôm nay. |
| 23 | **NPCQuestionGenerationSystem** | Tạo câu hỏi từ chủ đề đã biết. | NPC 30 hỏi NPC 31 về sở thích âm nhạc. |
| 24 | **NPCActiveListeningSystem** | Ghi nhận và xác nhận nội dung lắng nghe. | NPC 32 xác nhận đã hiểu NPC 33. |
| 25 | **NPCConversationEndingSystem** | Kết thúc hội thoại và lưu lý do. | NPC 34 kết thúc cuộc trò chuyện tự nhiên. |
| 26 | **NPCSocialEtiquetteSystem** | Kiểm tra phép lịch sự xã hội. | NPC 35 không ngắt lời NPC 36. |
| 27 | **NPCRumorPropagationSystem** | Lan truyền tin đồn có giới hạn. | NPC 37 truyền tin cho một người quen. |
| 28 | **NPCRumorVerificationSystem** | Ghi nhận chứng cứ kiểm chứng tin đồn. | NPC 38 kiểm tra thông tin trước khi tin. |
| 29 | **NPCSecretDiscoverySystem** | Tính khả năng phát hiện bí mật qua manh mối. | NPC 39 tìm ra bí mật nhờ nhiều manh mối. |
| 30 | **NPCTrustRepairSystem** | Khôi phục lòng tin sau xin lỗi hoặc bù đắp. | NPC 40 được NPC 41 tha thứ. |
| 31 | **NPCTrustDecaySystem** | Giảm lòng tin khi bị thất hứa hoặc bỏ bê. | NPC 42 mất dần lòng tin sau nhiều lần thất hứa. |
| 32 | **NPCRelationshipConflictSystem** | Theo dõi bất đồng chưa giải quyết. | NPC 43 và NPC 44 đang có mâu thuẫn. |
| 33 | **NPCApologySystem** | Ghi nhận lời xin lỗi và sự chấp nhận. | NPC 45 xin lỗi NPC 46. |
| 34 | **NPCBoundarySystem** | Quy tắc ranh giới cá nhân. | NPC 47 không muốn người khác chạm vào đồ riêng. |
| 35 | **NPCGroupBehaviorSystem** | Ước lượng mức gắn kết nhóm. | NPC 48 hợp tác tốt với nhóm của mình. |
| 36 | **NPCGroupConversationSystem** | Quản lý thành viên và lượt nói trong nhóm. | NPC 49 tham gia cuộc trò chuyện nhóm. |
| 37 | **NPCSocialReputationSystem** | Danh tiếng trong cộng đồng. | NPC 50 được cộng đồng đánh giá tích cực. |
| 38 | **NPCStatusDynamicsSystem** | Vị thế xã hội dựa trên uy tín và đóng góp. | NPC 1 được cộng đồng công nhận. |
| 39 | **NPCSocialNormSystem** | Quy tắc ứng xử của cộng đồng. | NPC 2 tuân thủ quy tắc khu dân cư. |
| 40 | **NPCCooperationSystem** | Nhiệm vụ hợp tác và đóng góp. | NPC 3 và NPC 4 cùng sửa công viên. |
| 41 | **NPCCompetitionSystem** | Thi đua thân thiện và bảng điểm. | NPC 5 thi chạy với NPC 6. |
| 42 | **NPCEmpathySystem** | Gợi ý phản ứng đồng cảm. | NPC 7 an ủi NPC 8 khi buồn. |
| 43 | **NPCPersuasionSystem** | Đánh giá sức thuyết phục. | NPC 9 thuyết phục NPC 10 tham gia sự kiện. |
| 44 | **NPCDeceptionDetectionSystem** | Phát hiện mâu thuẫn giữa lời khai và dữ kiện đã biết. | NPC 11 nhận ra câu chuyện không khớp dữ kiện. |
| 45 | **NPCSocialEventPlanner** | Lập sự kiện cộng đồng. | NPC 12 tổ chức buổi gặp mặt. |
| 46 | **NPCCommunityRoleSystem** | Vai trò của NPC trong cộng đồng. | NPC 13 làm tình nguyện viên. |
| 47 | **NPCInteractionHistorySystem** | Lịch sử tương tác xã hội. | NPC 14 lưu lần gặp NPC 15. |
| 48 | **NPCSocialCooldownSystem** | Thời gian chờ chống lặp hành động xã hội. | NPC 16 không gửi lời mời liên tục cho NPC 17. |
| 49 | **NPCHumanBehaviorDirector** | Điều phối hành vi xã hội theo tâm trạng và tình huống. | NPC 18 chọn rút lui khi quá căng thẳng. |
| 50 | **NPCSocialBehaviorRulesSystem** | Luật cho phép hoặc chặn hành vi xã hội. | NPC 19 chỉ vào phòng riêng khi được mời. |

### Integration and constraints

- The original modules 01–10 were preserved; modules 11–50 are additive. No original module was replaced.
- `LifeSimulationDirector` constructs the Batch 19 systems, connects the interaction director to trust, etiquette and interaction history, and includes module state in snapshot/restore where supported.
- These are deterministic local simulation systems. They do not call an external LLM, generate real audio, or perform psychological assessment.
- NPC examples are references to existing entities. No module in this batch creates NPC entities.
- The global population ceiling remains **1,000 NPC entities total**, including living, deceased and hibernated entities.
- Source files and integration were committed to `main`. No live Android device test or production benchmark is claimed.


## Android web runtime: Batch 20 NPC health, needs and wellbeing (50 modules)

Batch 20 adds 50 separate wellbeing modules under `web/niar/npc/`. These modules store simulation-only resident state, use bounded records, and attach to existing NPC IDs. They do not create residents, provide medical advice, diagnose real conditions, or call external services.

| # | Module | Responsibility |
|---:|---|---|
| 1 | **NPCVitalStatsSystem** | Vitality, constitution and resilience. |
| 2 | **NPCHealthConditionSystem** | Non-diagnostic simulated health conditions. |
| 3 | **NPCInjurySystem** | Simulated injuries and severity. |
| 4 | **NPCIllnessSystem** | Temporary illness states. |
| 5 | **NPCImmunitySystem** | Abstract resistance modifiers. |
| 6 | **NPCRecoverySystem** | Recovery progress over simulation time. |
| 7 | **NPCPainSystem** | Abstract pain intensity and relief. |
| 8 | **NPCFatigueSystem** | Fatigue accumulation and reduction. |
| 9 | **NPCSleepDebtSystem** | Unmet sleep minutes. |
| 10 | **NPCSleepScheduleSystem** | Preferred sleep windows. |
| 11 | **NPCSleepQualitySystem** | Restorative sleep quality. |
| 12 | **NPCHungerSystem** | Hunger need. |
| 13 | **NPCNutritionSystem** | Abstract nutrition balance. |
| 14 | **NPCHydrationSystem** | Hydration need. |
| 15 | **NPCThirstSystem** | Thirst intensity. |
| 16 | **NPCHygieneSystem** | Personal cleanliness need. |
| 17 | **NPCBathroomNeedsSystem** | Restroom urgency. |
| 18 | **NPCComfortSystem** | Environmental comfort. |
| 19 | **NPCTemperatureRegulationSystem** | Hot and cold exposure. |
| 20 | **NPCWeatherExposureSystem** | Outdoor exposure load. |
| 21 | **NPCStaminaSystem** | Short-term exertion reserve. |
| 22 | **NPCEnergySystem** | Available daily energy. |
| 23 | **NPCStressLoadSystem** | Accumulated stress load. |
| 24 | **NPCBurnoutSystem** | Prolonged overload and recovery. |
| 25 | **NPCMentalWellbeingSystem** | Abstract mood and wellbeing balance. |
| 26 | **NPCRelaxationSystem** | Restorative activities. |
| 27 | **NPCExerciseSystem** | Activity duration and exertion. |
| 28 | **NPCFitnessProgressSystem** | Gradual simulated fitness progress. |
| 29 | **NPCMobilitySystem** | Movement capability modifiers. |
| 30 | **NPCDisabilitySupportSystem** | Requested support accommodations. |
| 31 | **NPCAccessibilityNeedsSystem** | Access requirements. |
| 32 | **NPCMedicationScheduleSystem** | Fictional in-world care schedules. |
| 33 | **NPCTreatmentPlanSystem** | Fictional treatment milestones. |
| 34 | **NPCFirstAidSystem** | Basic in-world aid events. |
| 35 | **NPCHealthRiskSystem** | Aggregated simulation risk factors. |
| 36 | **NPCHealthHistorySystem** | Bounded health event history. |
| 37 | **NPCWellbeingGoalSystem** | Resident-defined wellbeing goals. |
| 38 | **NPCHabitTrackingSystem** | Recurring self-care habits. |
| 39 | **NPCRoutineAdherenceSystem** | Planned routine completion. |
| 40 | **NPCCaregiverSystem** | Assigned care relationships. |
| 41 | **NPCEmergencyResponseSystem** | Simulated emergency states. |
| 42 | **NPCHealthServiceSystem** | Access to in-world services. |
| 43 | **NPCClinicQueueSystem** | Bounded clinic waiting lists. |
| 44 | **NPCMedicalResourceSystem** | Fictional care resource availability. |
| 45 | **NPCHealthInsuranceSystem** | Fictional coverage flags and limits. |
| 46 | **NPCWellbeingAssessmentSystem** | Transparent simulation-only assessments. |
| 47 | **NPCNeedsPrioritySystem** | Urgent need ranking. |
| 48 | **NPCWellbeingRulesSystem** | Bounded wellbeing state transitions. |
| 49 | **NPCWellbeingDirector** | Coordinates the 48 subsystem modules. |
| 50 | **NPCLifeSupportSystem** | Essential-needs facade over injected systems. |

### Runtime contract

- `NPCWellbeingModule` is the shared bounded state primitive: records are capped at 1,000 per module, values are copied on read/write, and snapshots can be restored.
- `NPCWellbeingDirector` constructs the 48 domain modules, exposes `getModule(name)`, `ensureResident(npcId)`, `tick(minutes, activeNpcIds)`, and snapshot/restore.
- `NPCLifeSupportSystem` is an optional facade. It uses only systems explicitly injected by the caller.
- The 1,000-NPC world cap remains a separate global entity-registry responsibility. Batch 20 does not spawn NPCs or increase that cap.
- The data model is illustrative game simulation, not clinical modelling. Medication/treatment entries are fictional gameplay records, not real-world instructions.
- Source creation and GitHub integration are complete. Live browser execution, Android device testing and performance benchmarking have not been performed in this turn.
