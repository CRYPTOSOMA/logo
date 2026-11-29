# Hidden body: bits

<img src="dark.png" width="240" alt="Hidden body, dark"> <img src="light.png" width="240" alt="Hidden body, light">

Cryptosoma is Greek for "hidden body". The mark is a 16 by 16 grid of bits with a person cut out of it. The person is never drawn: it shows only as the gap where the bits stop.

The 256 bits spell `hidden` in ASCII, eight bits per letter, read row by row. A light square is a 1 and a dark square is a 0. Each row holds two letters, so the rows go `hi`, `dd`, `en` and repeat. Every letter starts with `011`, which is why columns 1 to 3 and 9 to 11 look striped.

The script cuts the figure out with a mask, leaving a clear gap round it. A square the figure covers more than three quarters of is dropped, and the rest are trimmed to the figure's edge. [resvg](https://github.com/thx/resvg-js) renders the PNGs.

```sh
bun install
bun run build
```

| file | what |
| --- | --- |
| `dark.svg` / `dark.png` | on near-black |
| `light.svg` / `light.png` | on off-white |
| `transparent.svg` / `transparent.png` | no background, works on light and dark |

The settings at the top of `index.js` control the word (`WORD`), the grid (`N`, `C`, `SQ`, `RND`), the gap round the figure (`G`), how much of a cut square has to be left to keep it (`KEEP`), and the figure's head, neck and shoulders (`HX` to `DROP`).
