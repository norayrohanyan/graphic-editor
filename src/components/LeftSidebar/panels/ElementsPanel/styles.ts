import styled from 'styled-components';

export const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 8px;
`;

export const Tile = styled.button`
  aspect-ratio: 1;
  display: grid;
  place-items: center;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.bgApp};
  cursor: pointer;
  padding: 10px;
  transition:
    border-color 0.15s,
    background 0.15s,
    transform 0.1s;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
    background: ${({ theme }) => theme.colors.bgSurface};
  }

  &:active {
    transform: scale(0.96);
  }

  /* The inline SVG sits inside; fill the tile minus padding. */
  svg {
    width: 100%;
    height: 100%;
  }
`;
