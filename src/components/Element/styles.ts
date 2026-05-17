import styled, { css } from 'styled-components';

export const Wrapper = styled.div<{ $selected: boolean }>`
  position: absolute;
  transform-origin: center center;
  cursor: move;

  ${({ $selected, theme }) =>
    $selected &&
    css`
      outline: 1.5px solid ${theme.colors.accent};
      outline-offset: 1px;
    `}
`;
