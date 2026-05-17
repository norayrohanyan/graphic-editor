import styled from 'styled-components';

export const ResizeHandle = styled.div`
  position: absolute;
  width: 10px;
  height: 10px;
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1.5px solid ${({ theme }) => theme.colors.accent};
  border-radius: 2px;
  transform: translate(-50%, -50%);
  z-index: 2;
`;

export const RotateHandle = styled.div`
  position: absolute;
  width: 12px;
  height: 12px;
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1.5px solid ${({ theme }) => theme.colors.accent};
  border-radius: 50%;
  transform: translate(-50%, -50%);
  cursor: grab;
  z-index: 2;

  &:active {
    cursor: grabbing;
  }
`;

export const RotateStem = styled.div`
  position: absolute;
  width: 1.5px;
  background: ${({ theme }) => theme.colors.accent};
  transform: translateX(-50%);
  z-index: 1;
`;
