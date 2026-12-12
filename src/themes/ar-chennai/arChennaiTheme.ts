// AR Chennai Mobiles brand theme for Astryx.
// Extends the neutral theme with the existing site identity: deep navy page,
// gold accent (from the logo), Poppins type. Dark only: the brand has no light
// version. Build after editing:
//   npx astryx theme build src/themes/ar-chennai/arChennaiTheme.ts
import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';

// One value for both slots of each [light, dark] tuple.
const both = (v: string): [string, string] => [v, v];

export const colorModes = ['dark'];

export const arChennaiTheme = defineTheme({
  name: 'ar-chennai',
  extends: neutralTheme,
  typography: {
    body: {family: 'Poppins', fallbacks: "'Noto Sans Tamil', 'Tamil Sangam MN', system-ui, sans-serif"},
    heading: {family: 'Poppins', fallbacks: "'Noto Sans Tamil', 'Tamil Sangam MN', system-ui, sans-serif"},
  },
  tokens: {
    // Surfaces
    '--color-background-body': both('#0a1628'),
    '--color-background-surface': both('#122140'),
    '--color-background-card': both('#13233f'),
    '--color-background-popover': both('#122140'),
    '--color-background-muted': both('#0e1b33'),
    // Brand accent: logo gold, dark text on it (13.5:1)
    '--color-accent': both('#ffd700'),
    '--color-accent-muted': both('#4d430f'),
    '--color-on-accent': both('#04111f'),
    '--color-text-accent': both('#ffd700'),
    '--color-icon-accent': both('#ffd700'),
    // Text (primary 15:1, secondary 8:1 on the surface colour)
    '--color-text-primary': both('#f8fafc'),
    '--color-text-secondary': both('#b9c2d3'),
    '--color-icon-primary': both('#f8fafc'),
    '--color-icon-secondary': both('#b9c2d3'),
    // Lines
    '--color-border': both('#ffffff1f'),
    '--color-border-emphasized': both('#3b4b6c'),
    '--color-border-control': both('#7d8aa3'),
  },
});
