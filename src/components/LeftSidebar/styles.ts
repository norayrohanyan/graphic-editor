import styled from 'styled-components';

export const Sidebar = styled.aside`
  display: flex;
  flex-shrink: 0;
  background: ${({ theme }) => theme.colors.bgSurface};
  border-right: 1px solid ${({ theme }) => theme.colors.border};
`;

export const Rail = styled.nav`
  width: ${({ theme }) => theme.sizes.leftRailW};
  display: flex;
  flex-direction: column;
  padding: 8px 6px;
  gap: 2px;
  border-right: 1px solid ${({ theme }) => theme.colors.border};
`;

export const ToolBtn = styled.button<{ $active: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 10px 4px;
  border-radius: ${({ theme }) => theme.radii.sm};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.accent : theme.colors.textMuted};
  background: ${({ $active, theme }) =>
    $active ? theme.colors.accentSoft : 'transparent'};
  transition: background 0.15s, color 0.15s;

  &:hover {
    background: ${({ $active, theme }) =>
      $active ? theme.colors.accentSoft : theme.colors.bgSurfaceHover};
    color: ${({ $active, theme }) =>
      $active ? theme.colors.accent : theme.colors.text};
  }
`;

export const ToolIcon = styled.span`
  display: grid;
  place-items: center;
`;

export const ToolLabel = styled.span`
  font-size: 11px;
  font-weight: 500;
`;

export const Panel = styled.div`
  width: ${({ theme }) => theme.sizes.leftPanelW};
  display: flex;
  flex-direction: column;
  min-height: 0;
`;

export const PanelHeader = styled.div`
  padding: 16px 16px 8px;
`;

export const PanelTitle = styled.h3`
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
`;

export const PanelBody = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 8px 16px 16px;
`;

export const Placeholder = styled.p`
  margin: 0;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textMuted};
`;
