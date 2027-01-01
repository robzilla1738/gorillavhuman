# Who does what, and what they agree on

**The game.** A silverback against a hundred people, in a clearing of a misty rainforest where an old zoo is being swallowed by the trees. Everything is written
in Slime. It should look like a film: low warm sun through mist, wet leaves, real anatomy, real weight. And it should be wild fun: bodies fly, pile up, cling and get shaken off.
Nobody bleeds; people get knocked out.

**Space.** Metres, seconds, y up, +z north. A creature at rest faces +z; its left is +x. A yaw of 0 looks along +z and grows toward +x. Light is linear. The sun stands low a little north of east, over the valley: before whoever faces the gate, on his left.

**The gorilla's size** is one number, `A_SIZE` in `shaders/place/src/lib.slime` (1.22; packages get it with `bones`). He is sculpted and moves in his own measure (`a_joint`), and everything that leaves
his model and his movement is in metres (`a_rest`, `s.ape_at`). Lengths of his in the fight, the camera and the picture are written `0.72 * A_SIZE`.

## Parts

| | |
|---|---|
| `tools/make` | the build: compiles what changed, makes shaders quick and short, bakes models, packs `dist/index.html` |
| `web/page.html` | the one page; its small script only carries out the calls Slime writes down |
| `packages/glass` | that line to the browser (`Link`), the graphics card (`Device`), the larder |
| `packages/kit` | numbers, chance, turns |
| `packages/bones` | both skeletons and what a pose is |
| `packages/stage` | all there is to see and hear at a moment (`Stage`), the numbers everybody agrees on, the place (`scene.slime`) |
| `packages/sculpt`, `ape`, `folk`, `land`, `zoo`, `forge` | models, made when the game is built |
| `packages/move` | how bodies hold themselves |
| `packages/sim` | the fight: physics, wits, blows, rules. Fills the `Stage` |
| `packages/view` | the picture of a `Stage`; a file for each part |
| `packages/hud` | words, bars and menus |
| `packages/play` | the loop: input, camera, screens, sound messages |
| `packages/speaker` | all sounds, as a program of its own in the audio thread |
| `shaders/common` | frame block, corners, noise, light, sky, air, ground |
| `shaders/place` | the lie of the land and his size: what models depend on too |
| `shaders/solid` people and hard things, `fur` gorilla, `ground` `grass` `leaf` land, `ruin` zoo, `sky`, `post`, `fx`, `hud` | |

**The flow of a frame** (`packages/play/src/lib.slime`): wish → `fight` fills the stage → camera → `show` draws → `draw_hud` → `hear_stage`.
The fight knows nothing of the picture, the picture nothing of the rules.

## The fight

What one sees and what the number says agree. Whoever rises higher than `HIGH` (2.5 m) or flies farther than `FAR` (6 m), is thrown, is one of the six nearest to a slam or a landing (fewer when the gorilla is out of breath: `shock`) or is struck at speed by a flying man is out, and is counted where
he comes down (`lie_about` in `packages/sim/src/falls.slime`). Whoever can still take it never flies: he is knocked off his feet (`tripped`, `hold_down`), some reel and stay standing (`reel`), and he comes back. Blows are counted in
shares of a man: each has a `tough`, a quarter of them below 1.7, the others from 18 on, and a blow that costs less than `GLANCE` of one only pushes. Those who run up in the first seconds are `hotheads` and go down at the first good blow.

Every blow of the gorilla and every blow of the old zoo is a deed with a number of its own (`new_deed` in `packages/sim/src/rules.slime`), and whoever goes down because of it, also at second hand, belongs to it. `E_OUT` tells it: `power` is the number of the
deed, `way.x` what it was (`G_*`, or 100 + `SITE_*`; 0 is nobody's). The words of praise count by deed (`one_out` in `packages/hud/src/count.slime`), so the number under a word is how many that one deed has put out, and it grows until the last of them has come down.
The small number beside the great one is how far the great one has just fallen, whoever did it.

`packages/sim/src/minds.slime` sets the rhythm. All of them wait as one horseshoe before the gorilla, up to four deep: everybody has his `slot`, an angle off `rule.front`, and his `ring`, how far off; the front turns slowly to where the
player looks, so that the crowd stands in the picture behind whoever attacks. Everything in the beginning goes by `rule.since`, the time since the fight counts: three run at 0.9 s, eight across the whole front at 2.6 s, then some from behind; after a
quarter of a minute come waves, and about every eighth man out the others begin something together (`packages/sim/src/wild.slime`). Behind the title `only_gather` holds that time at nothing. The last ten come at once, again and
again; the very last one (`packages/sim/src/last.slime`) is let get up first (`spared`: no blow reaches him until he stands, at most 5 s), looks round, puts his hands up, backs off, and faints if the gorilla comes near or roars. When the picture has seen him fly, `heap_up` lays everybody round the gorilla behind a cut.

What they do together is a `Deed` on the stage (`W_*`; `step` 1 they gather, 2 they stand ready, 3 they come), and three events tell of it: `E_DEED` when it begins to show, `E_FOILED` when the gorilla
answers it (`power`: how many went down), `E_MADE` when it strikes him. Each has one best answer: the ram is charged head-on, the pyramid loses its feet, what is thrown is struck back, the man on the
rock is taken down, the line is leapt into. A new one needs a number in `packages/stage`, a begin and a beat in `wild.slime`, a name and an answer in `deeds` of `packages/hud/src/bout.slime`.

Whoever lies for good stays as long as it looks like a fight and not like a heap: above `MESS` near the gorilla the eldest limp off to the trees, and where nobody looks they are simply gone.

While he roars in full rage the camera looks into his mouth from below (`hero_shot` in `packages/play/src/camera.slime`), then draws back. `Board.alone` is 1 meanwhile: nothing of the board stands in the picture but one small word at its foot, and the great number
waits until it is seen again. `Mood.hero` tells the picture the same, also for the end. What stands between the camera and him goes: leaves by `veils` and `in_face` in `shaders/leaf`, the bars of the iron cage by `opened` in `shaders/ruin`. People who would stand before his face then, or whose hand would lie over it, are not drawn (`off_his_face` in `packages/view/src/figures.slime`).

**What the board says.** Over the bar of his strength stands one thing at a time, large, with its key: first whatever is urgent (`wanted` in `packages/hud/src/bout.slime`: whom he has just caught, then those who hang on him, then the roar), else what he
has not tried yet, when it is just the right thing (`lesson`). Each lesson is told once, the swipe until he swipes, and what he has done is kept between visits. Great words stand below the number, which gives up its small words meanwhile.

### The old zoo takes part
`Stage.site` holds six places (`SITE_*` in `packages/stage/src/scene.slime`, where every `step` is explained): the watch tower, the ticket booth, the merry-go-round, the keepers' truck, the arch of the gate
and the cage. `packages/sim/src/places.slime` moves them and decides who suffers, `truck.slime` drives; `packages/view/src/zoo.slime` draws them from the site alone. What breaks off is a loose prop like all
others: the first `ABOUT` of `PROPS` stand about from the start, each of the rest belongs to one thing that can break (`P_ROOF` and up) and has kind 0 until then. Whoever asks what stands in the way asks
`obstacle_now(stage, i)`, not `obstacle(i)`: a fallen tower is a low wall, a booth in pieces is nothing. Everybody they hit goes through the same door as with the gorilla's blows, so he becomes a rag doll and is counted.

- The gorilla goes up the tower if it leaps at it or keeps walking against it (`G_CLIMB`, `E_CLIMB`, 1.5 s, `E_TOP`), stands `DECK` high, and leaps down with a leap (`E_DIVE`, then `E_BOMB` in place of `E_LAND`).
- The tower falls after that leap, after a charge or a slam at its legs, or the third swipe: `E_CREAK`, `E_TOPPLE`, two seconds later `E_CRUSH`. Who sees it coming runs out of its shadow.
- The cage: `at` is where its bars have been bent last, `turn` which way, `speed` 0..1 how far; the vertex shader of the zoo bends them.
- `E_BURST` tells of the booth and the arch, `E_SPIN` and `E_FLUNG` of the merry-go-round, `E_TEAR` of iron. The truck comes when 52 are left: `E_HORN`, `E_SKID`, `E_RUNDOWN` if it hits, `E_ROLL` each time it comes down on its side or roof.

## Corners and instances

Every mesh has corners of 36 bytes: `p` f32×3, `n` octahedral snorm16×2 (`unfold`), `ink` rgba8 as painted + openness of creases, `mat` u8×4 (material 0..255, fur, gloss, thin or slot),
`j` four bones u8, `w` their shares u8, `comb` snorm8×3 + sway. Instances are four vectors `a b c d`:

- **People** come in up to four meshes: body, head, hair or hat, full beard. Any head can wear any hair. `a.x` line of his bones now (2..101 or 102..201, the other hundred is a frame ago), `a.y` how far this level has come in (0
  whole, below 0 going out) or which shell of single hairs, `a.z` his size (below 0 for all but the body), `a.w` his seed. Body and hair: `b`: pattern (whole number the kind, rest chance; for hair
  how far single hairs stand off; on the other parts of a man how far his hair stands off as a whole, which is more from afar), sweat, 1 for who has his phone in the hand (`holds_phone` in `stage`); `c`: shoes, extra colour or hat, dirt, flash; `d`: skin, hair, top, bottom. Colours are one number, `0xrrggbb` as a float. A head or a beard instead: `b`: hairline
  (whole number the kind, rest how thick the hair is), sweat, mouth open 0..1, lids shut 0..1 (below 0 wide open); `c.x`, `d.z`, `d.w` three numbers 0..1 each: inner and outer brows raised, frown;
  upper lip drawn up, smile, mouth wide; where he looks (x, y), lower lids up; `c.y` how long the beard is. What a mood is made of: `packages/view/src/faces.slime`.
  What people are made of is as dark as in the street: the fairest skin gives back 0.37 of the red light, the whitest cloth 0.55, blond hair a third. Not one in ten is dressed in white. Whoever thinks they are too dark changes the exposure.
  Each mesh has four levels on the same corners (`LEVELS` in `packages/view/src/figures.slime`): the next one comes at 7, 10 and 19 m through the player's lens, at quality 2 at 3.5, 6 and 11 m (`NEARER`). From the third level on people share a few heads and cuts of
  hair, in shadows from the second. A shadow is thrown by the coarsest level, except in the finest map by somebody who is seen himself, and by nobody whose shadow is out of sight. Short hair stops at the third level:
  it is made of strips, and too few of them would leave a bald head. Under the hair the skin of the head has its colour, so gaps do not show.
- **The gorilla**: `a.x` 0, his first line in the bone texture.
  The gorilla: `a.w` which shell 0..1, `b`: metres along the hair, share of the wind, how far hair stands up; `c`: dirt, flash, rage, health. For his bare skin `b.x` is how far the nostrils stand open. In his mouth `mat` gloss is 0 for the lining of the nose, and thin is 1 for the tongue and for spit. How dark it is there goes by how far behind the lips a place lies (`hollow` in `shaders/fur`).
  Near the eye a strand of hair falls into up to five finer ones, each with a point (`many` and `near_by` in `hair`); from about 3 m on nothing of that is left.
- **Without bones**: `a.x = -1`, `b` place and size, `c` turn, `d` and `a.yzw` free.

Slot of a colour in `mat.w` for cloth, denim, leather, rubber (`.sheer(k)`): 0 as painted, 0.4 top, 0.6 bottom, 0.8 shoes, 1.0 extra. Paint such parts near white so the colour can multiply.

The bone texture holds three rows of a matrix for each bone: lines 0 and 1 the gorilla now and a frame ago, then twice a hundred people that take turns. Texels 72..95 of a man's line are
the turns of his bones as quaternions: people bend about a pivot, and `comb` of a body's corner is the way to it (a quarter of a metre for 1).
Heads are one net pulled into many faces, so a corner means the same place in each. A head's corner keeps in `j` where it lies in the first face (two numbers of 16 bits, x and y), in `w` how much it
follows the jaw, how it goes when the lids shut, whether it is lip, how deep it lies in the mouth, in `comb.x` how old the face is. Hair is made of strips: in `w` how far across and along its strip a
corner is, a chance, 1 for a solid mass. A beard's strips also keep `j` like a head's corner, and in `mat.w` how much they follow the jaw (0.5 not, 1 whole). Which bones carry all this follows from where they are (`head_shares` in `shaders/solid/src/face.slime`).
A phone is painted into the right hand of every body and hidden for who has none. Who sleeps on the ground (`F_ASLEEP`) costs no physics: `groan` in `packages/sim/src/doll.slime` lets him breathe and stir.
For hair `mat` gloss is how far single hairs stand off it (20 mm for 1), for cloth how it is sewn (`SEWN_*` in `packages/folk/src/body.slime`).

## Passes

`gather_*` of each part (fills streams, may draw into targets of its own) → four shadow maps in one sheet (near, middle, far, the gorilla's own) → main pass into light (`TEX_LIT`: rgb, share of
light from all around in alpha), way (`TEX_WAY`: movement in uv, folded normal), depth → `post_light` → effects → `post_finish`. Numbers of pipes, textures, targets, streams and meshes: `packages/view/src/ids.slime`.
Opaque fragment shaders return `Paint` through `paint(direct, soft, n, now, was)`. Things with holes `discard()`; grain that differs every frame is smoothed over time by the TAA.
Effects are drawn over `TEX_SCENE`, which already has its air and its dark corners: they end in `haze_to` and `haze_ink`, and mix with `P_MIX`, which leaves its alpha (the distance) alone. Dust also leaves a mark in `TEX_WAY` (`Veil` in `shaders/fx`): where it hides the picture nothing is carried over from the last frame, or its own flow would comb it into streaks. The far shadow map stands still over the clearing and is drawn every
fourth frame, when the middle one rests, or every sixth on weaker cards, which draw the middle one in every other frame: `Frame.due` says whose turn it is, and nothing is gathered for a map that rests. What casts a shadow asks
`in_shade_once`: it is left out of a wide map if a finer one shows all of its shadow; shadows take the plainest model. What smears in the last pass is the lesser of two movements, that on the screen and that in the clearing (`TEX_PAST`, z and w): so neither the wood smears when the camera turns nor he when it follows him. `steadied` compares it with the last frame's as well: where somebody ran and now nobody does, the old picture is thrown away, or he would leave a ghost.
A picture drawn smaller than the canvas must never show its pixels as squares. So everything `steadied` asks of the nine pixels round about is weighed by how near they are and reaches nought where one enters or leaves the
nine; whether the past is hidden is asked of four pixels and answered by shares; and where there is no past the picture is taken softly. The last pass sharpens, but never beyond what lies next to a pixel. One bright pixel all alone
is held down while the picture moves. After a jump of the camera (`far_apart` in `packages/view/src/lib.slime`) nothing is carried over and all shadow maps are drawn at once: whoever makes a cut need not say so.
What is worked out for the air at half or a quarter of the size is full of chance, which `stilled` smooths: across a crown as well, for the air before two of its leaves is the same. Too strict a look at distances there gave slanting lines in the leaves.
`dapple` is what the high crowns let through of the sun: patches that wander, the same for the ground, for people, for fur and for the haze, so shafts end in the patches they make.
Light for leaves and for hair: `lit_leaf`, `lit_hair`; how much sky the trees leave at a place: `shelter`, and with the green it takes on below leaves `sheltered`.
`lamp_on` is a film lamp for him alone: warm from beside the camera, on the side where the sun is not, and a rim from behind. `Mood.hero` says how much of it there is; the camera lets it
come and go (title, roar, the end). The sun's heading is `SUN_AT` in `packages/view/src/frame.slime`; the valley in `shaders/place` must lie open there, and the gaps of `sunbeam` in the grove run along its light. An entry that hands its whole corner on to a helper must
build it anew from its parts: what it does not read itself arrives as zeros.

The meadow is one thing in four layers, which all go by `worn_down`, `grows_to` and `flag` of `shaders/common/src/ground.slime`: the ground with its felt of old grass, tufts on cards (`grass.tuft`) as far
as 50 m, single blades within 7 m, and single stalks in seed (`grass.stalk`), which stand in drifts within 30 m. A patch of any of them is strewn in an order of chance, so `Device.part` can draw only the first
quarter, half or three quarters of it where the sward is thin. The sheet of leaves is 2048 wide and 4096 high, 4 by 8 cells; `packages/view/src/land/leaves.slime` paints them and
`packages/land/src/cards.slime` names them; cell 18 holds the eight heads of the stalks. Leaves smaller than a pixel are cut out by chance: it changes with each frame while the picture stands, and sticks to
the leaf (`stuck`) as soon as the picture moves on faster than the frames average out (`rushes`).

The old path of flat stones is worked out, not stored: `path_x`, `off_path` and `flag` (stones and joints) in the same file, used by the ground, the grass and the plants. `mire` is where water stands in the
middle of the clearing.

## Effects

`live_fx` hears the events of the fight and moves everything by `dt`; it needs no card, so a fight can be wound forward with it (`let_by`). `gather_fx` then fills two streams: solid bits
(grass and leaves, clods, splinters of four models, wings) and soft things (clouds sorted from far to near, bursts of specks, bent air, mist, gnats). What each event throws up is in `packages/view/src/fx/blows.slime`.
- **Pressed air** runs over the ground as a ring: `Frame.blast`, two of them, each where it began (x, z), how far it has come, how strong. `blasted` turns it into a push that grass and leaves add to the wind.
- **Clouds** are cards that look into one of eight small clouds, worked out on the card in the first three frames with the light that reaches them from six sides (`shaders/fx/src/cloud.slime`); so they can be turned
  and lit from wherever the sun stands. Three looks into the shadow map along their depth let shafts of sun fall through them. They thin out where they come near to a surface, close to the eye and
  between the eye and him, settle where a puddle lies, and throw shadows of their own into the nearest map (`fx.puff_shadow`).
- **Specks** are never sent one by one: an instance is a burst of 96, and the card works out where each is from the time that has gone by. Pollen needs no stream at all.
- Together clouds cover the picture at most 1.5, 3, 5.5 or 8 times over, by quality; the farthest fade first.

## How loud things are to each other

The game tells the speaker facts, once a frame (the records are listed at the top of `packages/speaker/src/hear.slime`); what is to be heard of them the speaker decides. Who decides what: `hear` who has to make a
sound of it, `arena` what the crowd as a whole makes of it (it gasps, pities, cheers, charges with one cry, chants to the beat of a deed, holds its breath), `gear` how the tower, the booth, the gate, the
merry-go-round and the truck sound, `blows` everything that strikes. A new event, thing (`P_*`) or obstacle (`O_*`) is silent or sounds of plain wood until it has a line there.

The crowd, the wood and the music are the bed, and the bed makes way: `world_tick` and `tune` in `packages/speaker/src/lib.slime` turn it down while he roars, for an instant at each heavy blow, and the more the
hotter the fight is. Two silences are kept free on purpose: the one before both fists come down, and the one after something too large to shout at. What is near is dry and full, what is far is thin, dull and
wet (`place`). Measured over four whole fights, rendered without a
browser from what the game told the speaker: -15 to -16.5 LUFS by the gated meter of EBU R 128, true peaks under -1 dB, the quiet tenth near -21; a strong hit stands 8 to 11 dB out of the quarter second
before it, a slam or a landing 12 to 22, a full roar 3 to 10 dB out of the second and a half before it; the music lies 12 dB under all the rest. For small speakers every heavy blow has a part between 150 and
400 Hz as well. Whoever adds a sound should keep those distances, rather than turn things up.

## Budgets (a middling laptop, 1080p, 60 frames)

- Triangles in a frame, shadow maps and all: under 2.2 million at quality 3, 1.3 million at quality 2; draws under 350. No shader over 30 KB. Gorilla 40 000 and his hair: at most 44 shells, 360 000 near at quality 3, 75 000 from 4.5 m on at quality 1 and 2, 12 000 from far away. A man near (to about 8 m): body 9 000, head 5 400, hair 2 000 to 5 000; then 2 600, 1 150 and about 1 000; far 900, 350 and about 250. At most 65 535 corners a mesh.
- The step of the fight under 4 ms, all else on the processor under 3 ms. No memory is ever asked for while playing: fixed arrays only.
- The page under 12 MB, ready in under five seconds. Shaders that no package asks for stay out of it.

## What a frame costs

Counted, not timed. A browser that counts sums (one addition, multiplication or the like on one number) and looks into textures drew one frame in the thick of a fight, the gorilla large in the
picture; the counts are turned into 1920x1080 at full scale. Each cell: millions of sums / millions of looks / millions of pixels worked on, those of leaves that are then cut out included. Quality 1 and 2
were counted in the middle of the third round and then corrected by reckoning for what changed after it (far trees cut to their shape, a few programs longer or shorter); quality 3 was counted at its start.
Quality 0 was first counted in the fifth round, in another view: in high grass beside a wall, the gorilla filling a fifth of the height. There quality 0 to 3 cost 12 900, 15 700, 17 600 and 22 100 million sums and 168, 203, 242 and 288
million looks, at full scale. What is drawn at the size of the canvas (smoothing, last pass, board, glow) is 3 200 of that at quality 0 and stays when the picture is drawn smaller: at step 0 it is half of everything. So whoever wants
to help the weakest cards must look there first, or make the canvas smaller (`Pace.poor`).

| Pass | Quality 1 | 2 | 3 |
|---|---|---|---|
| four shadow maps | 10 / 2 / 3.0 | 66 / 9 / 12.7 | 116 / 36 / 42.0 |
| what has trodden and lies in the grass | 3 / 0 / 0.0 | 3 / 0 / 0.0 | 14 / 0 / 0.1 |
| ground | 1113 / 15 / 0.8 | 820 / 12 / 0.5 | 353 / 9 / 0.3 |
| grass | 754 / 4 / 4.0 | 1025 / 6 / 5.4 | 1258 / 13 / 11.0 |
| trees and plants near | 393 / 4 / 0.8 | 1583 / 14 / 4.5 | 1859 / 28 / 6.6 |
| trees far away | 2740 / 15 / 10.9 | 1438 / 7 / 6.1 | 638 / 9 / 4.1 |
| his hair | 2028 / 0 / 2.6 | 2847 / 1 / 3.7 | 3884 / 2 / 4.2 |
| the rest of him, people | 399 / 4 / 0.3 | 402 / 4 / 0.4 | 233 / 3 / 0.2 |
| the old zoo | 275 / 3 / 0.2 | 274 / 3 / 0.2 | 541 / 9 / 0.5 |
| dust, leaves, sparks | 365 / 14 / 3.4 | 564 / 22 / 5.2 | 380 / 18 / 6.2 |
| corners, light from all around, haze (`post_light`) | 1149 / 45 / 4.1 | 1490 / 52 / 4.1 | 5747 / 78 / 5.2 |
| smoothing over time (reckoned anew in the fourth round: nine new pixels, four of the past, at every quality) | 1550 / 41 / 2.1 | 1550 / 41 / 2.1 | 1550 / 41 / 2.1 |
| soft focus, smear, glow | 105 / 15 / 1.4 | 155 / 17 / 1.5 | 155 / 17 / 1.5 |
| last pass | 576 / 12 / 2.1 | 901 / 25 / 2.1 | 894 / 28 / 2.1 |
| the board | 365 / 8 / 1.1 | 365 / 8 / 1.1 | 381 / 8 / 1.3 |
| corners of all meshes | 512 / 0 / 0.0 | 795 / 0 / 0.0 | 1176 / 0 / 0.0 |
| all | 12346 / 187 / 36.9 | 14285 / 227 / 49.8 | 19187 / 304 / 87.3 |

210, 240 and 290 draws; 0.7, 1.0 and 1.8 million triangles; 330 to 380 KB go to the card in each frame.
In the fifth round, everything of a whole frame, the mean and the dearest of twelve: quality 0 to 3 in the opening 195 to 213, 194 to 210, 170 to 175 and 153 to 159 draws, 0.79, 0.92, 0.92 and 1.01 million triangles at most; in the
thick of a fight 247 to 266, 268 to 284, 283 to 299 and 389 to 392 draws, 0.95, 1.10, 1.28 and 2.04 million at most. So quality 3 is forty draws over what is allowed, most of them people and their shadows (one draw for each mesh and level).

Memory for each pixel of the scene: light 8 bytes, way 8, depth 4, the picture after `post_light` 8, and 5 more in pictures of half and quarter size. For each pixel of the canvas: 32 in the two pairs that are
carried from frame to frame, 5 for glow and smear. The sheet of shadows: 2 bytes a place, 8 MB, and 32 MB from quality 2 on.

What that would take, in milliseconds of the card for each step of the pace, if a card reaches six tenths of what its maker tells. **This is reckoned; no card has been timed.**

| Card | Canvas | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| a laptop of 2019, built in: 0.4 million million sums a second, 25 GB/s | 1.0 million pixels | 35 | 42 | 51 | 51 | 61 | 75 | 90 | 103 |
| the same | 0.5 (`Pace.poor`) | 20 | 23 | 28 | 30 | 35 | 42 | 53 | 60 |
| built in today: 2.5 million million, 75 GB/s | 2.07 (1080p) | 14 | 17 | 20 | 20 | 24 | 29 | 35 | 39 |
| a card of its own, middling: 9 million million, 300 GB/s | 2.07 | 4 | 4 | 5 | 5 | 6 | 7 | 9 | 10 |
| the same | 3.69 (1440p) | 6 | 7 | 9 | 9 | 11 | 13 | 15 | 17 |

`COST` in `packages/view/src/pace.slime` is the third row against its last step (steps 0 and 1 are guessed from it; the count of the fifth round says 0.27 and 0.33). Whoever makes a pass much dearer should put a new number there. The dearest views are those through
leaves close to the eye: near trees then take several times what they take above.

Textures in a fight, counted from what the page asks for: 90 MB on a phone, 150 on a card nobody knows, 155 to 200 on one built in today, 370 on a card of its own.

## Where it runs, and what it does without

The page knows nothing of the game: it carries out calls, and what a browser lacks or refuses is simply not there (`dare` in `web/page.html`). What only the moment of a press may do (begin to sound,
catch the mouse, fill the screen) is laid down beforehand with `l.at_press`.

| Missing | Then |
|---|---|
| WebGL 2, or both float and half float targets | the page says so in words |
| `EXT_color_buffer_float` (some phones) | half floats do; distances for the mist and the soft focus are coarser |
| `KHR_parallel_shader_compile` | one program a step, so the row of figures on the veil still fills |
| filters of full floats, `EXT_float_blend` | never used |
| `DecompressionStream`, WebAssembly with vectors (before 2023) | the page says the browser is too old |
| the audio thread, or its program from one kind of address | the other kind of address, then silence |
| pointer lock | the rims of the window turn the camera |
| the browser's store | nothing is kept between visits |
| room on the card | `Device.room`: 0 a phone or a card that was lost, 1 most machines, 2 a card with memory of its own. What has been painted stays at half its size where there is less (`halve`) |
| enough time for a frame | smaller and plainer pictures, in ten steps (`packages/view/src/pace.slime`), and for the very weakest a smaller canvas |
| a name of the card | it counts as weak until it has shown what it can |
| a clock of the card (`EXT_disjoint_timer_query_webgl2`) | the pace goes by how long frames take, and tries |
| the graphics card, taken away for a while | all that lies on it is in one struct, `Card` of `packages/play`; the page fills it with zeros and Slime makes it anew, the fight waits in the pause |

**The first picture is a safe one.** `Force` reads the card's name (`packages/glass/src/force.slime`) and sets where the pace begins and how many pixels the canvas may have; while the title stands the pace goes
to the step that fits, in the fight it only ever moves by one step up. It aims at frames that come evenly, in step with the screen, and leaves the card an eighth of its time.
Where the browser does not tell how long the card was busy, a late picture is put down to the card: it goes down after less than half a second, and by as many steps as `COST` says it needs. Back up it goes one
step at a time and with patience, and a step up that proved too much is taken back once. Every change makes the targets anew, so there are four at most in the first ten seconds, whatever card it is.

**Water on the ground** is drawn by the ground itself (`meadow` in `shaders/ground`). It shows the wood upside down, reckoned and not looked up (`wood_in_water`: two rows of trunks, leaves, sky in the gaps, lower toward the valley), and his
dark shape (`him_in_water`). Looked at from above it is brown and clear, and its rim is black mud. Prints of shoes, pebbles and small shadows lie near the eye only, from quality 1 on.

**Nothing is done for the first time in a fight.** What everything is made of is painted behind the veil, one piece in each frame (`make_ready`), so that the bar moves and no browser takes the card for hung. Then one
small frame with everything in it is drawn that nobody sees, and `Device.rehearse` draws nothing once with each program and each mesh that was not in it: a browser builds its pipelines only at the first draw.
Programs are linked, targets asked for and textures made before; what comes later are only targets of another size when the pace changes its step.

A target that was needed once goes with `drop_target`: as long as it is there it keeps its textures on the card, even deleted ones.

At most ten textures and eleven varyings a shader: WebGL 2 promises sixteen and fifteen.

## Looking at it

`tools/make` from the root: `slime build tools/make --offline --release --opt speed --out build && SLIME=... SLIME_GRANT_FS_ROOT=. ./build/make`. Logs are in `build/logs`.
The words behind the address (`#on=-1&yaw=30&dist=4...`) are explained at the top of `packages/play/src/lib.slime`. They are read in every frame, so they can be changed while the game runs: words
about the camera or the quality only change the picture, all others begin the fight anew.
