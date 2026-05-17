import styled, { css } from 'styled-components';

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

export const StatusBar = styled.div`
  height: 36px;
  background: ${({ theme }) => theme.colors.bgSurface};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  flex-shrink: 0;
`;

export const Size = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const Hint = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textFaint};

  kbd {
    display: inline-block;
    padding: 1px 5px;
    margin: 0 2px;
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: 4px;
    background: ${({ theme }) => theme.colors.bgApp};
    font-family: -apple-system, BlinkMacSystemFont, sans-serif;
    font-size: 11px;
    color: ${({ theme }) => theme.colors.text};
  }
`;

export const Zoom = styled.div`
  display: flex;
  align-items: center;
  gap: 2px;
`;

const zoomBtnBase = css`
  height: 24px;
  border-radius: ${({ theme }) => theme.radii.sm};
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 13px;
  line-height: 1;
  display: grid;
  place-items: center;
  transition: background 0.15s;

  &:hover {
    background: ${({ theme }) => theme.colors.bgSurfaceHover};
    color: ${({ theme }) => theme.colors.text};
  }
`;

export const ZoomBtn = styled.button`
  ${zoomBtnBase};
  width: 24px;
  font-size: 16px;
`;

export const ZoomValue = styled.button`
  ${zoomBtnBase};
  min-width: 56px;
  padding: 0 8px;
  color: ${({ theme }) => theme.colors.text};
  font-variant-numeric: tabular-nums;
`;
