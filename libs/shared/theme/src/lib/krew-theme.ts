import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

/**
 * Krew brand palette
 *
 * Primary  — Krew Orange  #E8572A  (CTA, logo, accents)
 *          — Ember        #C2452A  (hover, dark variant)
 *          — Soft Coral   #F2936B  (icons, badges)
 *          — Terracotta   #D4795A  (illustrations)
 *
 * Surfaces — Light Sand   #FAF7F4  (main background)
 *          — Medium Sand  #F0EDE9  (cards, separators)
 *          — Charcoal     #1A1A1A  (titles, body text)
 *          — Soft Gray    #888888  (secondary text)
 */
export const KrewTheme = definePreset(Aura, {
  primitive: {
    krew: {
      50: '#FFF0EA',
      100: '#FDDDD0',
      200: '#FAC4AA',
      300: '#F2936B',
      400: '#EC6D45',
      500: '#E8572A',
      600: '#D04820',
      700: '#C2452A',
      800: '#9E3520',
      900: '#7A2818',
      950: '#561E12',
    },
    sand: {
      0: '#FFFFFF',
      50: '#FAF7F4',
      100: '#F0EDE9',
      200: '#E5E0D8',
      300: '#CFC8BE',
      400: '#B5A998',
      500: '#9A8C7C',
      600: '#7E7062',
      700: '#64584A',
      800: '#4A4038',
      900: '#302820',
      950: '#1A1A1A',
    },
  },

  semantic: {
    primary: {
      50: '{krew.50}',
      100: '{krew.100}',
      200: '{krew.200}',
      300: '{krew.300}',
      400: '{krew.400}',
      500: '{krew.500}',
      600: '{krew.600}',
      700: '{krew.700}',
      800: '{krew.800}',
      900: '{krew.900}',
      950: '{krew.950}',
    },

    colorScheme: {
      light: {
        primary: {
          color: '{krew.500}',
          contrastColor: '#FFFFFF',
          hoverColor: '{krew.700}',
          activeColor: '{krew.800}',
        },
        highlight: {
          background: '{krew.50}',
          focusBackground: '{krew.100}',
          color: '{krew.700}',
          focusColor: '{krew.800}',
        },
        surface: {
          0: '{sand.0}',
          50: '{sand.50}',
          100: '{sand.100}',
          200: '{sand.200}',
          300: '{sand.300}',
          400: '{sand.400}',
          500: '{sand.500}',
          600: '{sand.600}',
          700: '{sand.700}',
          800: '{sand.800}',
          900: '{sand.900}',
          950: '{sand.950}',
        },
      },

      dark: {
        primary: {
          color: '{krew.400}',
          contrastColor: '#FFFFFF',
          hoverColor: '{krew.300}',
          activeColor: '{krew.200}',
        },
        highlight: {
          background: 'color-mix(in srgb, {krew.500}, transparent 84%)',
          focusBackground: 'color-mix(in srgb, {krew.500}, transparent 76%)',
          color: 'rgba(255,255,255,0.87)',
          focusColor: 'rgba(255,255,255,0.87)',
        },
        surface: {
          0: '#FFFFFF',
          50: '{sand.950}',
          100: '{sand.900}',
          200: '{sand.800}',
          300: '{sand.700}',
          400: '{sand.600}',
          500: '{sand.500}',
          600: '{sand.400}',
          700: '{sand.300}',
          800: '{sand.200}',
          900: '{sand.100}',
          950: '{sand.50}',
        },
      },
    },
  },
});
