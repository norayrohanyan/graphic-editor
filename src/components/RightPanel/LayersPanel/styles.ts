import styled from 'styled-components';

export const List = styled.div`
  display: flex;
  flex-direction: column;
  padding: 6px 0;
`;

export const Empty = styled.div`
  padding: 24px 16px;
  text-align: center;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 13px;
`;

export const DropZone = styled.div<{ $active: boolean }>`
  height: 2px;
  background: ${({ $active, theme }) =>
    $active ? theme.colors.accent : 'transparent'};
  margin: 0 8px;
  transition: background 0.1s;
`;
