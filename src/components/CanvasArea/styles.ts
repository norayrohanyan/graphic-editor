import styled from 'styled-components';

export const Workspace = styled.main`
  flex: 1;
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.colors.bgWorkspace};
  min-width: 0;
  position: relative;
`;

export const Viewport = styled.div<{ $panning: boolean; $spaceHeld: boolean }>`
  flex: 1;
  position: relative;
  overflow: hidden;
  touch-action: none;
  cursor: ${({ $panning, $spaceHeld }) =>
    $panning ? 'grabbing' : $spaceHeld ? 'grab' : 'default'};
`;

export const TransformLayer = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  transform-origin: 0 0;
  will-change: transform;
`;
