import 'styled-components';

declare module 'styled-components' {
  export interface DefaultTheme {
    colors: {
      error: string;
      primary: string;
      secondary: string;
      success: string;
      danger: string;
      warning: string;
      info: string;
      light: string;
      dark: string;
      background: string;
      surface: string;
      text: string;
      textSecondary: string;
      border: string;
      shadow: string;
    };
    breakpoints: {
      sm: string;
      md: string;
      lg: string;
      xl: string;
      tablet: string;
    };
    spacing: {
      xs: string;
      sm: string;
      md: string;
      lg: string;
      xl: string;
    };
    borderRadius: {
      lg: string;
      sm: string;
      md: string;
    };
    transitions: {
      default: string;
    }
  }
}