import styled from 'styled-components';

export const Row = styled.div<{ $selected: boolean; $dragging: boolean }>`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  margin: 0 6px;
  border-radius: ${({ theme }) => theme.radii.sm};
  cursor: pointer;
  user-select: none;
  background: ${({ $selected, theme }) =>
    $selected ? theme.colors.accentSoft : 'transparent'};
  opacity: ${({ $dragging }) => ($dragging ? 0.4 : 1)};
  transition: background 0.1s;

  &:hover {
    background: ${({ $selected, theme }) =>
      $selected ? theme.colors.accentSoft : theme.colors.bgSurfaceHover};
  }
`;


export const Name = styled.span<{ $hidden: boolean }>`
  flex: 1;
  min-width: 0;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.text};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  opacity: ${({ $hidden }) => ($hidden ? 0.4 : 1)};
`;

export const IconBtn = styled.button<{ $active?: boolean }>`
  width: 22px;
  height: 22px;
  display: grid;
  place-items: center;
  border-radius: 4px;
  color: ${({ $active, theme }) =>
    $active ? theme.colors.text : theme.colors.textFaint};
  opacity: ${({ $active }) => ($active ? 1 : 0.6)};
  flex-shrink: 0;
  transition: background 0.1s, opacity 0.1s;

  &:hover {
    background: ${({ theme }) => theme.colors.bgSurfaceHover};
    opacity: 1;
  }
`;
