# HOLLOW ROW

![HOLLOW ROW poster](poster.webp)

A third person horror game that runs in the browser. Play it here: https://musmancodes.github.io/Hollow-Row/

Four dead guests sit at a table, and one chair is empty. Your brother Eli went to Hollow Row, a dead street of twelve empty houses, and stopped writing. You went to look for him. Now his voice is on the radio, the street is awake, and Agnes Hollow will not let anybody leave.

## Chapters

Each chapter has its own missions, on Easy, Medium or Hard. Follow the gold mark on the map.

1. **The House**: you are locked in number seven with jinn and ghosts.
2. **The Graveyard**: open the crypt, take the river key, and keep away from the Witch.
3. **The River**: mend the boat at the jetty, in the rain.
4. **The Ballroom**: light the four fires and put an end to Agnes Hollow.

**The Whole Row** is free play: everything together, with three ways out. The hearse and the boat are real ones now: you drive or row yourself out.

**The Lake Road** is free roam: drive the hearse round the lake, take the boat out, swim, or walk through the woods, at night, sunrise or in daylight. Somebody may be standing in the road.

## Who you will meet

- **Ghosts and jinn**: seven ghosts, each with its own voice and things to say, and three kinds of jinn. They can appear right in front of you. When you put them down they fall, lie there for a while, and are gone.
- **The weeping woman**: leave her alone. Go near her, or keep your light on her, and she gets up and runs at you.
- **The painted guest**: he jumps out and says trick or treat. Give him something, or fight him.
- **The Warden**: an iron bell for a head. Blind, and he hears every step. Rain covers your sound.
- **Agnes Hollow**: the Witch. She does not go down easily.

## Fighting

- Ghosts and jinn lift their arms before they strike. Guard or roll, then hit back.
- Three hits in a row end in a strong one. Keep the attack button down for a heavy blow that throws them back.
- Guard at the last moment and the blow is turned back. Your next hit counts double.
- Roll through a blow and strike at once to catch them off guard.
- A kick pushes them away and breaks the blow they were about to land.
- Running takes your breath. When it is gone you have to stop and get it back.
- Hand weapons (poker, axe, spade), a revolver, a shotgun and fire bottles.
- If your health runs out you lose a candle and get up again right where you fell. The game saves by itself in your browser.

## Controls

| Action | Key |
|---|---|
| Move, look | W A S D and the mouse |
| Run / crouch | Shift / C |
| Attack | Left click or R |
| Heavy blow | Keep attack held |
| Kick | X or the middle button |
| Guard | Right click or Q, hold |
| Escape roll | Space |
| Hand weapon, revolver, shotgun, fire | 1, 2, 3, 4 or the wheel |
| Drink a tonic | 5 |
| Use, take, hide, get in or out | E |
| Drive or row | W A S D, Space for the hand brake, Shift to pull harder on the oars |
| Full map | M |
| Ask Eli where things are | H |
| Torch / change view | F / V |
| Pause and missions | P or Esc |

It also works on phones, with buttons on the screen.

## How it is made

Plain JavaScript, HTML, CSS and GLSL shaders with [Three.js](https://threejs.org). There is nothing to build: open `index.html` from any web server.

Pictures and light: photographed surfaces with slopes and roughness (PBR), fog with real depth, planar mirror images in water and on wet or polished floors, contact shadows, glowing lamps (bloom), colour grading and rain. Settings has the time of day (night, sunrise or day) and a smooth mode for slower computers.

| File | What it does |
|---|---|
| `game.js` | The player, the fights, the missions, the story and the menus |
| `real.js`, `cast/` | The people: photographed faces, skin, eyes, hair and clothes |
| `moves.js` | Recorded human movement |
| `body.js` | The cast: hero, Witch, weeping woman, painted guest, Warden, ghosts, jinn |
| `world.js`, `map.js`, `hall.js` | The house, street, graveyard, river and ballroom |
| `land.js` | The lake, the ring road, hills and woods outside the walls |
| `nature.js` | Water, mirrors, rain, puddles, grass |
| `post.js` | Fog, glow and colours |
| `title.js` | The living front page |
| `sound.js` | Every sound, made live by the browser |
| `hud.js` | The maps |

## Credits

- Three.js: MIT licence.
- Bodies, faces, hair and clothes: [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox) avatars, MIT licence, Copyright (c) Microsoft Corporation. The licence text is in `cast/LICENSE.md`.
- Walking and running: CMU Graphics Lab Motion Capture Database, mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217.
- Wood, plaster, brick, stone, cloth and metal surfaces: Poly Haven, CC0, through the `fitout-assets` package.
- Grass: ambientCG, CC0, from the Terrain3D demo. Cobbles and bark: Babylon.js Assets, CC BY 4.0.
- The front page picture was supplied by the owner of this game.
- Story, characters, level design and code are original to this game.
