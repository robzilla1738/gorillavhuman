# Gorilla v 100 Humans

One silverback against a hundred people, in a clearing of a misty rainforest where an old zoo is being swallowed by the trees. Bodies fly, pile up, cling to him and are shaken off.
Nobody bleeds and nobody dies: people get knocked out.

![Eighty-one left, and three of them have built a tower](dist/picture.jpg)

**[Play online](https://gorilla.slimelang.org/)** or open [`dist/index.html`](dist/index.html): a double click on the file is enough. It is one file, needs no server and no network, and asks for a browser of 2023 or later with WebGL 2.

## Controls

| | Keys and mouse | Pad | Fingers |
|---|---|---|---|
| Move, look | W A S D, mouse | left stick, right stick | left thumb, right thumb |
| Charge | Shift | left trigger | push the stick to its rim |
| Swipe (hold to go on) | left button | left face button or right trigger | hold Swipe and drag to aim |
| Grab, then throw | right button or E | right face button | Grab, then Throw |
| Slam the ground | F or middle button | top face button | Slam |
| Leap | Space | bottom face button | leap |
| Roar, when the amber bar is full | R | right shoulder | roar |
| Shake them off | Q | left shoulder | shake |
| Pause, sound off | Esc or P, M | start | the two bars |

Keys count by where they are, not by what is printed on them. The settings hold look speed, inverted look, camera shake, master volume, music, quality, captions and full screen. Set Music to zero to keep just the sounds of the fight and the forest.

On a phone, drag anywhere on the lower left to move. Push until the stick turns amber to charge. Keep it there to run while swiping, grabbing, throwing, slamming, roaring or shaking people off. The stick follows long drags, so lift or pull back a thumb’s width to stop or a little farther to reverse. Drag on the right to look around. You can also hold **Swipe** and drag to turn while attacking. **Shake** appears when someone hangs on.

## Share a fight

After a win or loss, choose **Share** next to **Fight Again**. The link shows that fight’s grade, knockouts, time, best combo, biggest hit and longest throw. Friends can open it to play their own round. Browsers without a share sheet copy the result and link, or show selectable text if the clipboard is unavailable.

The numbers are in the URL. Anyone with the link can see or change them. Shared results are for friendly challenges and never update anyone’s saved bests.

## How to play

You are the gorilla. Put all hundred out before they wear you down. What you have not tried yet is told over the bar of your strength, when it is just the right thing.

- Swipe at whoever runs up: one good blow puts the reckless ones out. Three in a row end in a wide one.
- Slam or leap where they stand thickest. Both take your breath: do it twice in a row and the next one is weaker, until you have rested a moment.
- They jump on you and hold on, and that is what wears you down most. Shake them off, or pull one off with a grab. Whom you hold you can swing round and round, and throw.
- Blows fill the amber bar. When it is full, roar: for eight seconds you are quicker and nothing tires you.
- What they begin together has one best answer, which is told when it begins: charge the battering ram, knock the feet of the pyramid away, swipe back what they throw.
- The old zoo helps. Walk right up to the watch tower to climb it, and leap down into the thick of them; a few hard blows at its legs, and it falls on them. The ticket booth, the merry-go-round, the iron cage, the gate and the keepers' truck are worth a visit too.
- The end gives a grade from D to S: for time, strength left, the longest row of blows and the biggest hit.

## What it is made of

All of it is written in Slime, a young systems language that compiles to WebAssembly and to shaders: the game, the shaders, the models, the materials, the typeface, every sound and the program that builds it. There are no pictures, no recordings, no
fonts and no libraries. The gorilla and the people are sculpted in code and baked into meshes by the build; bark, earth and leaves are painted by the graphics card when the game begins; voices, blows and
music are made as they are heard.

The browser script in [`web/page.html`](web/page.html) starts WebAssembly, carries out the calls Slime writes into memory, hands back events and opens the share sheet when asked.

The game still works as a single file. The online version also serves result pages at `/r/grade-out-seconds-combo-hit-throwTenths`. [The Worker](cloud/worker.mjs) returns HTML and a matching PNG for link previews. The cover and header come from the title sequence at `#screen=0&since=1.9&t=8&hold=2&q=3` at 1200×630 and 1200×478. The score sheet and web font use outlines from `hud.traced`. To check the previews locally, run `wrangler dev --port 8792` and `node --test cloud/worker.test.mjs`.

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

To look at one moment, put words behind the address, such as `#fight&out=40&t=3`. They are explained at the top of
[`packages/play/src/lib.slime`](packages/play/src/lib.slime).
