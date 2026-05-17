import styled from 'styled-components';

export const TextOptionList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const TextOption = styled.button`
  display: flex;
  align-items: center;
  padding: 12px 14px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.bgApp};
  color: ${({ theme }) => theme.colors.text};
  text-align: left;
  transition: border-color 0.15s, background 0.15s;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
    background: ${({ theme }) => theme.colors.bgSurface};
  }
`;
