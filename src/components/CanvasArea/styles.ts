import styled from 'styled-components';

export const Workspace = styled.main`
  flex: 1;
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.colors.bgWorkspace};
  min-width: 0;
  position: relative;
`;

export const Scroll = styled.div`
  flex: 1;
  overflow: auto;
  display: grid;
  place-items: center;
  padding: 48px;
`;

export const ArtboardWrap = styled.div`
  display: grid;
  place-items: center;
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

export const Zoom = styled.div`
  display: flex;
  align-items: center;
  gap: 2px;
`;

export const ZoomBtn = styled.button`
  width: 24px;
  height: 24px;
  border-radius: ${({ theme }) => theme.radii.sm};
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 16px;
  line-height: 1;
  display: grid;
  place-items: center;
  transition: background 0.15s;

  &:hover {
    background: ${({ theme }) => theme.colors.bgSurfaceHover};
    color: ${({ theme }) => theme.colors.text};
  }
`;

export const ZoomValue = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.text};
  min-width: 44px;
  text-align: center;
  font-variant-numeric: tabular-nums;
`;
