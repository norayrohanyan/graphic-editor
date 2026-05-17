import styled from 'styled-components';

export const Wrapper = styled.div`
  position: absolute;
  transform-origin: center center;
`;

export const Rect = styled.div`
  width: 100%;
  height: 100%;
`;

export const Circle = styled.div`
  width: 100%;
  height: 100%;
  border-radius: 50%;
`;

export const Text = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  white-space: pre-wrap;
  word-break: break-word;
  user-select: none;
  line-height: 1.2;
`;
