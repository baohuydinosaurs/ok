# NIAR MINE | Native UE5 Android foundation

This repository now contains the first native Unreal Engine C++ project foundation. It is **not** a completed game and has not yet been compiled or run.

## Current implementation

- UE5 C++ game module and game/editor targets.
- Android-only project target declaration.
- Third-person player character with camera boom and mobile virtual joystick input mappings.
- World subsystem with a deterministic in-game clock.
- NPC schedule component that updates from the simulation clock using local deterministic rules.

## Build status

**IMPLEMENTED (source files committed):** project descriptor, C++ module, player pawn, simulation clock, NPC schedule evaluator, mobile input configuration.

**NOT YET TESTED:** Unreal Build Tool compilation, Android packaging, device launch, touch behavior, rendering, persistence, NPC navigation, tower content, and performance.

No HTML/Three.js prototype is used. No paid service or asset is required by this foundation.

## Required next step

Open `NIARMine.uproject` in an installed UE5 environment, allow project files to be generated, compile the Development Editor target, then fix all compiler errors before adding a test map and Android device build. The engine association currently targets UE 5.4; adjust it only if the installed UE5 version differs.
