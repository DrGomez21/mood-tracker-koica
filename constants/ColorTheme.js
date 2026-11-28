import { DefaultTheme, DarkTheme } from '@react-navigation/native';

const Light = {
  neutral: {
    black: "#090A0A",
    darkest: "#202325",
    dark: "#404446",
    grey: "#72777A",
    light: "#CDCFD0",
    lighter: "#E3E5E5",
    lightest: "#F2F4F5",
    white: "#FFFFFF",
  },

  primary: {
    darkest: "#1D2A60",
    darkBlue: "#30459D",
    blue: "#4868EC",
    light: "#7D94F2",
    lighter: "#B1C0F8",
    lightest: "#DAE1FB",
  },
};

const Dark = {
  neutral: {
    black: "#F5F6FA",
    darkest: "#E1E4EB",
    dark: "#B9BFCC",
    grey: "#969EAE",
    light: "#50596B",
    lighter: "#343B49",
    lightest: "#222836",
    white: "#151922",
  },

  primary: {
    darkest: "#C3CEFF",
    darkBlue: "#A3B4FF",
    blue: "#8098FF",
    light: "#465DB3",
    lighter: "#303F76",
    lightest: "#252F50",
  },
};

const createTheme = (palette) => ({
  ...palette,

  background: palette.neutral.white,
  surface: palette.neutral.lightest,

  text: palette.neutral.black,
  textSecondary: palette.neutral.grey,

  border: palette.neutral.lighter,
  inputBorder: palette.neutral.light,
  inputBackground: palette.neutral.lightest,
  placeholder: palette.neutral.grey,

  button: palette.primary.blue,
  buttonText: palette.neutral.white,
  buttonPressed: palette.primary.darkBlue,

  accent: palette.primary.blue,
  accentBackground: palette.primary.lightest,

  tabBar: palette.neutral.white,
  tabActive: palette.primary.blue,
  tabInactive: palette.neutral.grey,

  disabled: palette.neutral.lighter,
  disabledText: palette.neutral.grey,

  icon: palette.neutral.black,
});

export const ColorTheme = {
  light: createTheme(Light),
  dark: createTheme(Dark),
};

export const NavigationTheme = {
  light: {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      ...ColorTheme.light,
      primary: ColorTheme.light.accent,
      card: ColorTheme.light.surface,
    },
  },

  dark: {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      ...ColorTheme.dark,
      primary: ColorTheme.dark.accent,
      card: ColorTheme.dark.surface,
    },
  },
};

export default ColorTheme;
