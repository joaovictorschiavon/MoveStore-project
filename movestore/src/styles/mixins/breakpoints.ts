import { css } from 'styled-components';

export const breakpoints = {
  up: (breakpoint: string) => `@media (min-width: ${breakpoint})`,
  down: (breakpoint: string) => `@media (max-width: ${breakpoint})`,
};

export const flexCenter = css`
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const flexBetween = css`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const container = css`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
`;
