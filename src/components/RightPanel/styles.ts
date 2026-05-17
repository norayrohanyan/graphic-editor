import styled from 'styled-components';

export const Panel = styled.aside`
  width: ${({ theme }) => theme.sizes.rightPanelW};
  background: ${({ theme }) => theme.colors.bgSurface};
  border-left: 1px solid ${({ theme }) => theme.colors.border};
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  min-height: 0;
`;

export const Tabs = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  flex-shrink: 0;
`;

export const Tab = styled.button<{ $active: boolean }>`
  padding: 12px 8px;
  font-size: 13px;
  font-weight: 500;
  color: ${({ $active, theme }) =>
    $active ? theme.colors.text : theme.colors.textMuted};
  background: transparent;
  border: none;
  border-bottom: 2px solid
    ${({ $active, theme }) => ($active ? theme.colors.accent : 'transparent')};
  cursor: pointer;
  transition: color 0.15s, border-color 0.15s;

  &:hover {
    color: ${({ theme }) => theme.colors.text};
  }
`;

export const TabBody = styled.div`
  flex: 1;
  overflow-y: auto;
  min-height: 0;
`;
