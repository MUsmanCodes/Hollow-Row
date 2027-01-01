# HOLLOW ROW

![HOLLOW ROW poster](poster.webp)

A third person horror game that runs in the browser. Play it here: https://musmancodes.github.io/Hollow-Row/

Adam, Sara, Ayan and Zoya leave the city for four days in the forest. On a road that is not on the map, somebody is standing in the rain. When Adam wakes up, the car is against a tree, smoke is coming out of it, and the back doors are open. His wife and both his children are gone.

## Chapters

Every chapter is the story of one guest at the table, with its own people, its own secret and its own missions, on Easy, Medium or Hard.

0. **The opening film and the road.** The trip, the crash, and the clues Sara left behind. You can skip the film.
1. **The House: The Bell Keeper's Daughter.** Silas Crane locks every lost child in number seven. Find his daughter's three things, and she will tell you where your son is.
2. **The Graveyard: The Grave With No Name.** Your little girl followed a lady with a spade. Open the grave she left blank, and find Zoya in the crypt.
3. **The River: The Ferryman's Lamps.** Sara sits at the end of the jetty and does not hear you. Light the three lamps, wake her, mend the boat, and row.
4. **The Ballroom: The Last Dance.** All four of you, and four empty chairs. Put an end to Agnes Hollow. There are two endings.

**The Whole Row: Three Who Got Away** is free play: everything together, with three ways out.

**The Lake Road: The Passenger** is free roam: drive the hearse round the lake while the undertaker's story is told, take the boat out, swim, or walk.

## Where to go

Small gold lights on the floor lead to the next thing. Under the mission, the green line says where to go and the red line says where to keep away from. The full map (M) shows a red ring where something dangerous is.

## Treasure, and where you left off

At the end of every chapter there is a chest, and you open it yourself. The gold you find is counted up on the first page.

Every chapter keeps its own place. **Continue** takes you back to where you were, and **Start from the beginning** begins the chapter again.

## Who you will meet

- **Ghosts and jinn**: seven ghosts, each with its own voice and things to say, and three kinds of jinn. They can appear right in front of you, slip behind your back, and pretend to be dead.
- **The weeping woman**: leave her alone. Go near her, or keep your light on her, and she gets up and runs at you.
- **The painted guest**: he jumps out and says trick or treat. Give him something, or fight him.
- **The Warden**: an iron bell for a head. Blind, and he hears every step. Rain covers your sound.
- **Agnes Hollow**: the Witch. She does not go down easily.

## Fighting

- Ghosts and jinn lift their arms before they strike. Guard or roll, then hit back.
- **When something crouches, it is about to leap at you.** Roll, or hold your guard. If it gets you, hit Attack again and again to break free, or you lose a candle.
- Light blows do not stop them. A third hit, a heavy blow, a kick, a counter or a shot does.
- Attack while you are running to strike as you arrive. Press T to keep your eyes on one of them.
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
| Lock on to one enemy | T |
| Break free | Attack or E, again and again |
| Kick | X or the middle button |
| Guard | Right click or Q, hold |
| Escape roll | Space |
| Hand weapon, revolver, shotgun, fire | 1, 2, 3, 4 or the wheel |
| Drink a tonic | 5 |
| Use, take, hide, get in or out | E |
| Drive or row | W A S D, Space for the hand brake, Shift to pull harder on the oars |
| Full map | M |
| Ask Eli, on the radio, where things are | H |
| Torch / change view | F / V |
| Pause and missions | P or Esc |

It also works on phones and tablets, held either way. When something can be taken, opened or read, a big gold button appears: tap it. Bullets, bottles and tonics are picked up as you walk over them.

## How it is made

Plain JavaScript, HTML, CSS and GLSL shaders with [Three.js](https://threejs.org). There is nothing to build: open `index.html` from any web server.

Pictures and light: photographed surfaces with slopes and roughness (PBR), fog with real depth, planar mirror images in water and on wet or polished floors, contact shadows, glowing lamps (bloom), colour grading and rain. Settings has the time of day (night, sunrise or day) and a smooth mode for slower computers.

| File | What it does |
|---|---|
| `film.js`, `car.js` | The opening film, and the family car |
| `gold.js` | The treasure chest |
| `story.js` | The stories, the notes and the endings |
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
- Letters: IM Fell English by Igino Marini and Barlow by Jeremy Tribby, SIL Open Font Licence.
