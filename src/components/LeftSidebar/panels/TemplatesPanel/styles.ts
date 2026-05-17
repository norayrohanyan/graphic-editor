import styled from 'styled-components';

export const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const Card = styled.button`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 6px;
  padding: 8px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.bgApp};
  cursor: pointer;
  text-align: left;
  transition:
    border-color 0.15s,
    background 0.15s,
    transform 0.1s;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
    background: ${({ theme }) => theme.colors.bgSurface};
  }

  &:active {
    transform: scale(0.99);
  }
`;

export const Frame = styled.div`
  width: 100%;
  aspect-ratio: 16 / 10;
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.sm};
  display: grid;
  place-items: center;
  overflow: hidden;
`;

export const Stage = styled.div`
  position: relative;
  background: ${({ theme }) => theme.colors.bgSurface};
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
`;

export const Meta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  padding: 2px 4px 0;
`;

export const Name = styled.span`
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
`;

export const Dim = styled.span`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textFaint};
  font-variant-numeric: tabular-nums;
`;
