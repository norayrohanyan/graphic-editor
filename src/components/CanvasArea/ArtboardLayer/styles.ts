import styled from 'styled-components';

export const Artboard = styled.div`
  background: ${({ theme }) => theme.colors.bgSurface};
  box-shadow: ${({ theme }) => theme.shadows.artboard};
  border-radius: 2px;
  position: relative;
  display: grid;
  place-items: center;
`;

export const Empty = styled.span`
  color: ${({ theme }) => theme.colors.textFaint};
  font-size: 14px;
  user-select: none;
  pointer-events: none;
`;
