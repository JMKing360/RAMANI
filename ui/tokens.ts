// The only place colours and type are defined. Enkoro can inherit RAMANI by replacing this file.
export const tokens = {
  color: {
    navy: "#14284B",
    navyMid: "#2B4A75",
    steel: "#3E5C7A",
    ink: "#0F1B2D",
    grey: "#5F6B7A",
    greyLight: "#9AA5B1",
    line: "#D9DEE5",
    surface: "#F4F6F9",
    white: "#FFFFFF",
  },
  font: {
    display: "'Source Serif 4', Georgia, serif",
    body: "'Inter', system-ui, sans-serif",
  },
  motion: { duration: 0.45, ease: [0.22, 0.61, 0.36, 1] as const },
};

export function applyTokens(el: HTMLElement) {
  const c = tokens.color;
  const vars: Record<string, string> = {
    "--navy": c.navy, "--navy-mid": c.navyMid, "--steel": c.steel, "--ink": c.ink,
    "--grey": c.grey, "--grey-light": c.greyLight, "--line": c.line, "--surface": c.surface, "--white": c.white,
    "--font-display": tokens.font.display, "--font-body": tokens.font.body,
  };
  for (const [k, v] of Object.entries(vars)) el.style.setProperty(k, v);
}
