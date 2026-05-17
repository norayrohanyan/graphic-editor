import styled from 'styled-components';

export const Bar = styled.header`
  height: ${({ theme }) => theme.sizes.headerH};
  background: ${({ theme }) => theme.colors.bgSurface};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  display: flex;
  align-items: center;
  padding: 0 16px;
  gap: 16px;
  flex-shrink: 0;
`;

export const Left = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex: 1;
  min-width: 0;
`;

export const Center = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  justify-content: flex-end;
`;

export const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
`;

export const LogoMark = styled.span`
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.accent} 0%, #a855f7 100%);
  color: white;
  display: grid;
  place-items: center;
  font-size: 16px;
  font-weight: 700;
`;

export const LogoText = styled.span`
  font-size: 15px;
`;

export const FileNameBtn = styled.button`
  font-size: 14px;
  color: ${({ theme }) => theme.colors.textMuted};
  padding: 6px 10px;
  border-radius: ${({ theme }) => theme.radii.sm};
  transition: background 0.15s;

  &:hover {
    background: ${({ theme }) => theme.colors.bgSurfaceHover};
    color: ${({ theme }) => theme.colors.text};
  }
`;

export const IconBtn = styled.button`
  width: 32px;
  height: 32px;
  border-radius: ${({ theme }) => theme.radii.sm};
  display: grid;
  place-items: center;
  color: ${({ theme }) => theme.colors.textMuted};
  transition: background 0.15s, color 0.15s;

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.bgSurfaceHover};
    color: ${({ theme }) => theme.colors.text};
  }

  &:disabled {
    opacity: 0.4;
    cursor: default;
  }
`;

export const GhostBtn = styled.button`
  padding: 8px 14px;
  border-radius: ${({ theme }) => theme.radii.sm};
  font-size: 13px;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.text};
  transition: background 0.15s;

  &:hover {
    background: ${({ theme }) => theme.colors.bgSurfaceHover};
  }
`;

export const PrimaryBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: ${({ theme }) => theme.radii.sm};
  font-size: 13px;
  font-weight: 600;
  background: ${({ theme }) => theme.colors.accent};
  color: white;
  transition: background 0.15s;

  &:hover {
    background: ${({ theme }) => theme.colors.accentHover};
  }
`;

export const DropdownWrap = styled.div`
  position: relative;
`;

export const Menu = styled.div`
  position: absolute;
  right: 0;
  top: calc(100% + 6px);
  min-width: 140px;
  padding: 6px;
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  box-shadow: ${({ theme }) => theme.shadows.md};
  display: flex;
  flex-direction: column;
  gap: 2px;
  z-index: 100;
`;

export const MenuItem = styled.button`
  padding: 8px 12px;
  text-align: left;
  border-radius: ${({ theme }) => theme.radii.sm};
  font-size: 13px;
  color: ${({ theme }) => theme.colors.text};
  transition: background 0.1s;

  &:hover {
    background: ${({ theme }) => theme.colors.bgSurfaceHover};
  }
`;
