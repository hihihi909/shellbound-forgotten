# Shellbound Forgotten 2.5.8

A retro action platformer adapted from Astro Hop by Nuno Amorim (MIT). Kenney Pixel Platformer assets (CC0), Phaser (MIT). See the included licenses.

[Play Shellbound Forgotten](https://hihihi909.github.io/shellbound-forgotten/)

Keyboard: WASD, Space, F/X/Shift. Touch: joystick, jump and shoot. Offline support after initial load.

2.3.0: Player top speed 220 (was 240); acceleration 1450 (was 1600); walking enemies 34 (was 40). Jump height, joystick and A/B controls unchanged. Online update checks at title screen.

2.4.1: Camera tracks player at screen centre from the first frame; edge scenery beyond playable bounds; swap controls moved to the side.

2.5.0: Ten worlds with 15 stages each (150 total); original levels retained as each world’s opening stage; automatic local checkpoint after every clear.

2.5.1: Head-sized 24×20 mystery/brick hitboxes (previously 18×18), one nearest box per head bump.

2.5.7: 48ms grounded crouch, stretched airborne takeoff and soft landing recovery. Coyote and wall jumps remain immediate.

2.5.3: Ten world landscapes with stage-local colors, new cliffs, steps and platform routes; original shell troopers use ice, ember and pulse blasters. Ice temporarily slows; other bolts deal damage. Enemies telegraph before attacking.

2.5.7: Swap controls is now inside Settings (title or pause). Original offline chiptune Crystal Caravan, music toggle and volume, master mute and background/pause lifecycle.

2.5.7: four selectable original heroes, six new power mushrooms (Wingcap, Frostcap, Embercap, Bubblecap, Springcap, Voltcap), plus classic growth, star and extra life. Avatar settings are saved locally. Wings glide while holding jump and provide one extra aerial lift. All 150 stages and prior checkpoints remain intact.

2.5.7 Highland Trails: every campaign stage has a 41-column stepped ridge with two pipes and a valid bonus route, taller background mountains, more responsive enemy AI, a directional hero profile and two airborne poses. Original checkpoints, 150 stages, avatars, mushroom powers, settings, offline and auto-updates preserved.

Connectivity update: Settings displays measured uncached same-origin website response time in milliseconds (not multiplayer ping); supports Offline and Unavailable states. The standalone iOS project uses local resources and displays Offline.

2.5.8: A modest 12% world-camera zoom makes the hero, blocks, terrain, enemies and pickups appear larger during levels. The camera follows the player, keeping the same stage geometry, movement, collision, HUD, controls and settings. Connectivity measurement remains in Settings.

2.5.8 web startup: a completed offline install now loads its local engine and graphics without waiting for the network. A slow HTML response falls back to the installed shell after 2.5 seconds; online version checks still run and first installation still requires the full files.
