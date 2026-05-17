import styled, { css } from 'styled-components';

export const Bar = styled.div`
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
