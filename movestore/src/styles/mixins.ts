import { DefaultTheme } from 'styled-components';

export const mediaQueries = {
  mobile: `@media (max-width: 480px)`,
  tablet: `@media (max-width: 768px)`,
  desktop: `@media (min-width: 1024px)`,
  above: (breakpoint: string) => `@media (min-width: ${breakpoint})`,
  below: (breakpoint: string) => `@media (max-width: ${breakpoint})`,
};

export const flexCenter = `
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const flexBetween = `
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const gridAutoFit = (minWidth: string = '280px') => `
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(${minWidth}, 1fr));
  gap: 1rem;
`;

export const visuallyHidden = `
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`;

export const focusVisible = (theme: DefaultTheme) => `
  &:focus-visible {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
  }
`;
