# Gorilla v 100 Humans

One silverback against a hundred people, in a clearing of a misty rainforest where an old zoo is being swallowed by the trees. Bodies fly, pile up, cling to him and are shaken off.
Nobody bleeds and nobody dies: people get knocked out.

![The silverback in the clearing](dist/picture.jpg)

**To play**, open [`dist/index.html`](dist/index.html) in a browser of 2023 or later with WebGL 2. It is one file and needs no network.

## Controls

| | Keys and mouse | Pad | Fingers |
|---|---|---|---|
| Move, look | W A S D, mouse | left stick, right stick | left thumb, right thumb |
| Charge | Shift | left trigger | push the stick to its rim |
| Swipe (hold to go on) | left button | left face button or right trigger | claw |
| Grab, then throw | right button or E | right face button | hand |
| Slam the ground | F or middle button | top face button | fists |
| Leap | Space | bottom face button | leap |
| Roar, when the amber bar is full | R | right shoulder | roar |
| Shake them off | Q | left shoulder | shake |
| Pause, sound off | Esc or P, M | start | the two bars |

Keys count by where they are, not by what is printed on them. The settings hold look speed, inverted look, camera shake, volume, quality, captions and full screen.

## What it is made of

All of it is written in Slime, a young systems language that compiles to WebAssembly and to shaders: the game, the shaders, the models, the materials, the typeface, every sound and the program that builds it. There are no pictures, no recordings, no
fonts and no libraries. The gorilla and the people are sculpted in code and baked into meshes by the build; bark, earth and leaves are painted by the graphics card when the game begins; voices, blows and
music are made as they are heard.

The one exception is the small script in [`web/page.html`](web/page.html). A browser can start WebAssembly only from JavaScript, so it unpacks the game, carries out the calls that Slime writes into its
memory (on this object, call that, with these numbers), and hands back what happened. It knows nothing about the game.

## How the parts fit

`packages/play` asks what the player wants, `packages/sim` lets the fight go on and fills a `Stage`, `packages/view` draws that stage, `packages/hud` writes over it, and `packages/speaker` makes it sound.
The fight knows nothing of the picture, and the picture nothing of the rules. [`docs/CONTRACTS.md`](docs/CONTRACTS.md) says who does what and what they agree on,
[`docs/SCULPTING.md`](docs/SCULPTING.md) how bodies are modelled, [`docs/SLIME.md`](docs/SLIME.md) what is good to know about the language.

## To build and to test

With the Slime compiler at hand as `$SLIME`, from the root:

```sh
$SLIME build tools/make --offline --release --opt speed --out build && SLIME_GRANT_FS_ROOT=. ./build/make
```

This compiles only what has changed and writes `dist/index.html`. Each package has its tests beside its code: `$SLIME test packages/sim --offline --backend vm` runs those of the fight, and
`--backend jit` is quicker for the others.

To look at one moment, put words behind the address, such as `#fight&out=40&time=3`. They are explained at the top of
[`packages/play/src/lib.slime`](packages/play/src/lib.slime).
