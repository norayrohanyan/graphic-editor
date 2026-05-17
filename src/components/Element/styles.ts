import styled, { css } from 'styled-components';

export const Wrapper = styled.div<{ $selected: boolean }>`
  position: absolute;
  top: 0;
  left: 0;
  transform-origin: center center;
  cursor: move;
  will-change: transform;

  ${({ $selected, theme }) =>
    $selected &&
    css`
      outline: 1.5px solid ${theme.colors.accent};
      outline-offset: 1px;
    `}
`;
