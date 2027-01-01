# Sculpting

Every solid thing is made here from numbers, when the game is built: `packages/sculpt` is the bench, `packages/forge` the native program that runs it,
`packages/ape`, `folk` and `land` hold the models. Making takes as long as it likes within reason (up to about 20 seconds a model; the build runs four at once).

Work in this order and look at pictures after every step: **big forms first** (silhouette in front of the sky, from three sides), then the middle ones
(muscles, folds, planes of the face), then small ones, then paint. Compare with what you know of real anatomy and measure: wrong proportions cannot be
saved by detail. Nothing in nature is perfectly round, straight or even.

A corner keeps: place, direction, painted colour with a shade for creases (made for you), **material** `M_*` (packages/stage), **fur** length 0..1,
**gloss**, **thin** (for skin: how much light comes through; for cloth, denim, leather, rubber: whose colour it takes, see CONTRACTS.md), up to four bones
with their shares, and **comb**: which way hair lies, in the model's space, its length 0 (stands up) .. 1 (lies flat).
`glaze(0xrrggbbu32, M_..., BONE)` and then `.on(bone)` `.inked(ink)` `.of(material)` `.glossy(0..1)` `.furred(0..1)` `.sheer(0..1)` `.fade(ink2, from, to)` `.chained(n, step)` `.swaying(k)`.

`s.brush(mark, |d| Dab { ..d })` hands you every corner after firing (`d.at`, `d.n`, `d.look`, `d.shade`, `d.comb`, `d.sway`, `d.bone`) to repaint: blotches,
veins, dirt, a silver back, the lie of the hair. `hash3`, `noise3` from `kit` help.

## Clay

Clay is a list of forms that melt into each other, then one `fire` turns it into a mesh.

```slime
let mut c = clay(0.03, A_PAIRS)              // size of a cell, first bone that comes in pairs (-1 for none)
c.add(egg(vec3(0.0, 1.2, 0.0), vec3(0.4, 0.5, 0.3)).pinched(0.2), glaze(0x35506au32, M_PELT, A_CHEST))
c.twin = true                              // from here every form is also made on the other side
c.add(limb(vec3(0.3, 1.4, 0.0), vec3(0.6, 1.0, 0.1), 0.12, 0.08).melt(0.06), glaze(0x35506au32, M_PELT, A_ARM))
c.twin = false
c.fire(mut s, 5000)                        // at most this many triangles
```

**Cells.** A detail needs about three cells. 0.012-0.017 for something slender or small, 0.03 for something huge, 0.02 for the head of something huge. Half the cell costs about four times the time. A big creature should be two clays: a fine head and a coarser body, each with a `shadow` where the other one is, so the crease between them stays dark.

**Forms** (all return a `Form`)

| | |
|---|---|
| `orb(at, r)` | a ball |
| `egg(at, r3)` | a ball with three radii; most of any body |
| `limb(a, b, ra, rb)` | straight, round ends |
| `cone(a, b, ra, rb, edge)` | cone, drum or stump with flat ends |
| `disc(at, face, r, thick)` | a coin |
| `brick(at, half, edge)` | a box |
| `wedge(at, half, edge)` | a box that narrows to an edge at the top: axe heads, roofs, boots |
| `hoop(at, r, out, tall)` | a ring round y: belts, collars, crowns |
| `lathe(at, [(radius, height)...])` | turned on a wheel: helmets, pots, towers, robes, hat brims |
| `tube([(place, radius)...])` | bent, any thickness along it: necks, tails, thighs, horns, serpents. Up to 15 nodes |
| `coil(at, turns, r0, r1, rise, t0, t1)` | snail shell, ram's horn, curled tail |
| `plate(at, face, up, thick, outline)` | any outline cut from a sheet |
| `petal(at, up, face, long, wide, thick, curl)` | one leaf with thickness |
| `rock(at, r3, facets, edge, seed)` | a boulder; another for every seed |
| `crystal(a, b, r, sides, tip, seed)` | root to point |
| `half(at, up)` | everything below a plane, for `keep` and `carve` |

**What you can do to a form** (chain them)

| | |
|---|---|
| `.melt(k)` | flows into what is there over `k`; 0 is a hard crease |
| `.grip(k)` | how wide the bones share the joint (usual 1.5 x melt) |
| `.bleed(k)` | 0 a clean colour line, 1 colour runs all across the melt |
| `.fine(k)` | above 1 keeps more triangles here: faces, hands |
| `.turned(pitch, yaw, roll)` `.along(axis)` `.facing(face, up)` | turn it |
| `.pinched(k)` | egg: pear shaped, wide end up for positive |
| `.tapered(x, z)` | brick: size of its top |
| `.oval(wide, high, up)` | tube, limb, hoop: not round |
| `.fluted(n, deep, twist)` `.ringed(n, deep)` | tube: grooves along it, rings of horn around it |
| `.walled(t)` | only the skin, `t` thick: hollow armour, shells, lanterns. Never thinner than two cells |
| `.crisp()` `.soft_edge()` | lathe and egg keep hard corners; plate gets a smooth outline |
| `.bowed(x, y)` `.beveled(w)` | plate: bend it back, thin its rim |
| `.again()` | a copy, to use the form twice |

**Relief** (one per form): `.cracked(size, deep, wide, seed)` net of grooves · `.plated(size, deep, seed)` uneven plates · `.ribbed(size, deep)` · `.lumpy(size, deep, seed)` · `.chipped(size, deep, seed)` bites · `.pebbled(size, deep, seed)` scales, cobbles · `.hewn(size, deep, seed)` chisel marks · `.folded(size, deep, seed)` cloth, bark.

**What you can do with a form**

| | |
|---|---|
| `c.add(form, glaze)` | join it |
| `c.carve(form, glaze)` | cut it out; the cut has this look. For mouths, nostrils, eye sockets, button holes |
| `c.cut(form)` | cut it out, look unchanged |
| `c.keep(form)` | throw away all that is outside it; only the box around a finite form is fired, so that the cell can be finer |
| `c.paint(form, glaze, amount)` | colour whatever surface lies inside the form, with a clean line |
| `c.wear(form, glaze, amount)` | press the form's relief into what is there; grooves take the glaze. |
| `c.shadow(form)` | is not there, but darkens what is near. Put one where a cape or hat will hang |
| `c.open()` ... `c.close(melt)` | a piece of its own: cuts inside touch only this piece. With `twin` off; mirror with `flip_since(mark)` |
| `c.touch(p, way)` | walks to the surface: `{at, n, bones, shares, hit}`. To set rivets, moss, scales |

**Order matters.** `carve`, `cut`, `keep`, `paint` and `wear` act on what came *before* them.

## Wares

Thin things straight into the shape. Cheap, sharp, and most of what makes a figure look rich.

| | triangles |
|---|---|
| `s.vane(kind, at, way, face, long, wide, curl, g, steps)` one feather, leaf, petal, scale, tongue (`V_*`) | 8 a step |
| `s.rod(nodes, g, sides, steps)` horn, tooth, wire, whisker, leg | about 2 x sides x steps |
| `s.sweep(nodes, up, outline, hard, twist, g, steps)` any outline carried along a line | the same |
| `s.blade(spine, side, thick, ground, g, edge, steps)` sword, sickle, axe; the edge has its own glaze | 16 a step |
| `s.sheet(nu, nv, fn(u, v), thick, g, back, cols)` cape, wing, sail, crescent | about 5 x nu x nv |
| `s.turned(at, axis, profile, around, g)` goblet, wheel, gem setting | 2 x around x points |
| `s.gem(a, b, r, sides, tip, g, seed)` | 4 x sides |
| `s.slab(at, face, up, outline, thick, bow, dome, edge, g, rim)` armour plate with its own rim | 4 x points |
| `s.stud(at, n, r, tall, g, sides)` rivet, wart, berry | 5 x sides |
| `s.chain(nodes, links, g)` | 64 a link |
| `s.sign(at, face, up, size, bold, strokes, g)` a rune | 4 a stroke |
| `ball(mut s, at, r3, g, round, rings)` eyes | 2 x round x (rings - 1) |

`let m = s.mark()` remembers a place. Then `s.mirror(m, pairs)` makes the other side, `s.place(m, at, turn, size)` moves what was built at the origin, `s.brush(m, |d| ...)` hands you every corner to repaint, and `s.hush(m, c)` darkens it where it lies close to the clay `c`.

A row of feathers is a loop, and it is the irregularity that makes it live: vary length, width, angle and tint a little with `hash1(i, seed)`.

`let m = s.mark()` remembers a place, `s.mirror(m, pairs)` makes the other side of what was added since, `s.place(m, at, turn, size)` moves it.
`inspect(s, bones)` tells if a model is sound; the forge prints it. `coarser` makes the coarser levels on the same corners.
