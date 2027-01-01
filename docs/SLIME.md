# Slime, as this game needs it

Newest compiler (`v0.1.0/integration`, 0.0.10). The reference is `docs/` of the Slime repository. What one trips over:

- **Strings**: `"{x}"` puts a value in; a real brace is `{{` or `}}`. No triple quotes.
- **Numbers**: no `as`. `.to_f32() .to_i32() .to_u32() .to_usize() .to_u8() .trunc_i32() .ceil_i32() .wrapping_to_u32() .to_bits()`, `f32.from_bits(u)`. Indices are `usize`, shifts take `u32`.
  Adding or multiplying integers past their range stops the program: use `.wrapping_mul`, `.wrapping_add`. `trunc_i32` of something that is not a number stops it too: guard with `sane(x)`.
  Write `0.0 - x` where `-x` is refused.
- **Borrowing**: `f(mut x)` lends for writing. An argument may not read what another argument writes: `let v = g(s)` first, then `f(mut s, v)`. Structs marked `@copy` may be copied; others only lent or `take`n.
- **Large things**: never build or return a big struct or array by value; the stack is small. Take `mut x: Thing` and fill it. Everything the game keeps starts as zeros.
- **Names**: `use pkg.*` brings all public names in flat; two of the same name are an error. Name things after their package where others may have the same idea.
- **On the web a `[u8]` takes four bytes for each element.** No `[u8; N]` or `[bool; N]` in what crosses to the page.
- **A program that only calculates needs nothing; printing or files need `uses { Console, Fs }`** on the function and all its callers.
- `assert` in `test "name" { ... }`; `slime test packages/x --backend jit`. `println` only works in tests and native programs.
- No `asin`/`acos` for the web (the linker misses them): use `atan2`. `kit` has `sine`, `cosine`, `turn`, `qmul`, `qrot`, `dice`, `noise3`, `spring`, `chase`...

## Shaders

- A shader package is a library of functions marked `@gpu(vertex)` or `@gpu(fragment)` in `src/lib.slime`. The pipeline's name for one is `"package.function"`.
- `@binding(0, n) @uniform f: Frame`, `@binding(0, n) t: texture2d<f32>`, `depth_texture2d`, `sampler`, `comparison_sampler`. Slots are the same everywhere: see `shaders/common/src/frame.slime`.
- Textures: `t.load(vec2i(x, y), 0)`, `t.sample(s, uv)` (not inside an `if` or a loop that differs between pixels), `t.sample_level(s, uv, lod)`, `t.sample_grad(s, uv, dx, dy)`, `d.compare(tap, uv, z)`, `discard()`, `dpdx`, `dpdy`, `fwidth`.
  Each texture is read through one sampler only; how it is filtered is set when the texture is made (`T_LINEAR`, `T_REPEAT`).
- A helper that takes a texture, if it is `pub` in a library, must be used by some shader of that library. In `common` the function `keep_all` does that.
- No matrix from rows, no matrix times number. Matrix times vec4 works.
- A helper for the card never takes anything `mut`: the shortener of the build does not know such arguments. It gives back what it changed.
- **Arithmetic**: the compiler writes exact (slow) arithmetic; `tools/make` turns it back into the card's own. If the build says "still does exact arithmetic", tell `native` in `tools/make/src/relax.slime` what that helper does.
  After that `tools/make/src/shrink.slime` writes the shader anew, about a tenth as long: one-use values stand where they are used, vectors and loops are whole again, names are short. The result is
  `build/shade/PACKAGE/ENTRY.quick.glsl`. Both stages of a pipeline must go through it, for it also names what goes from one to the other. It knows no `mut`
  arguments: a helper in a shader gives its new value back.
- What a vertex shader takes in must use the names `p n ink mat j w comb a b c d` for a corner and its instance (the build goes by them).
- Ordinary functions of a shader library can be used by the game too: one sky, one ground for both.

## Tests

`slime test packages/NAME --offline --backend jit`: compiled, a few seconds. Without `--backend jit` the test machine gives up after a hundred million steps, and some tests here (plants finding room, whole fights for the camera, sculpting) need more. Only `packages/sim` needs the plain machine: the compiled one has too little memory for a whole fight.

For changes to touch input, try portrait Safari on an iPhone or its simulator. Push the stick forward until it turns amber. Hold Swipe, lift only the attacking thumb and tap Swipe again. The stick should stay amber and the gorilla should keep running straight through both attacks. Lifting the left thumb should stop the run.

When replaying this in a browser test, use adjacent touch IDs such as `305562807` and `305562808` and swap their order in `touches` mid-swipe. Both IDs round to `305562816` as f32. Small IDs like 0 and 1 miss this regression.
