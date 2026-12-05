export type StylePreset = { id: string; label: string; prompt: string };

export const STYLE_PRESETS: StylePreset[] = [
  {
    id: "sketch",
    label: "Hand-drawn sketch",
    prompt:
      "hand-drawn pencil and ink sketch illustration, loose expressive linework with visible cross-hatching and construction lines, off-white sketchbook paper texture, a few muted watercolour wash accents, hand-lettered headline typography",
  },
  {
    id: "watercolour",
    label: "Watercolour",
    prompt:
      "soft watercolour painting, wet-on-wet blooms and gentle colour bleeds, visible cold-press paper grain, airy light palette, delicate brush-script headline",
  },
  {
    id: "ink-brush",
    label: "Chinese ink brush",
    prompt:
      "traditional Chinese ink-brush painting, expressive black sumi strokes with sparse red accents, rice-paper texture, generous negative space, calligraphic brush lettering",
  },
  {
    id: "kawaii",
    label: "Kawaii cartoon",
    prompt:
      "cute kawaii cartoon illustration, rounded chunky shapes with thick soft outlines, cheerful pastel palette, friendly characters, bubbly rounded typography",
  },
  {
    id: "flat-vector",
    label: "Flat vector",
    prompt:
      "clean flat vector illustration, simple geometric shapes, no gradients or textures, limited bold colour palette, crisp modern sans-serif typography",
  },
  {
    id: "retro",
    label: "Retro 70s",
    prompt:
      "1970s retro poster style, warm orange, mustard and brown palette, sunburst and wavy stripe motifs, slightly faded print grain, chunky rounded display typography",
  },
  {
    id: "risograph",
    label: "Risograph print",
    prompt:
      "risograph print style, two or three overlapping spot colours with slight misregistration, grainy halftone texture, bold graphic shapes, punchy display typography",
  },
  {
    id: "swiss",
    label: "Swiss modernist",
    prompt:
      "Swiss International Typographic Style, strict grid layout, bold sans-serif type as the main visual element, asymmetric composition, flat colour blocks, high contrast",
  },
  {
    id: "pop-art",
    label: "Comic / pop art",
    prompt:
      "comic book pop-art style, bold black outlines, Ben-Day halftone dots, saturated primary colours, dynamic action lines, punchy comic lettering",
  },
  {
    id: "paper-cut",
    label: "Paper cut-out",
    prompt:
      "layered paper cut-out craft style, stacked coloured paper with soft drop shadows for depth, visible paper fibres, playful handmade feel, cut-paper letterforms",
  },
  {
    id: "neon",
    label: "Neon synthwave",
    prompt:
      "neon synthwave style, dark night background, glowing magenta and cyan neon lines, retro-futuristic grid horizon, light bloom, glowing neon-tube typography",
  },
  {
    id: "chalkboard",
    label: "Chalkboard",
    prompt:
      "hand-drawn chalkboard art, dark slate background, dusty white and pastel chalk strokes, decorative doodles and flourishes, mixed hand-lettered chalk typography",
  },
  {
    id: "photo",
    label: "Photorealistic",
    prompt:
      "photorealistic, cinematic lighting, shallow depth of field, rich natural colour, clean modern typography layered over the photograph",
  },
];
