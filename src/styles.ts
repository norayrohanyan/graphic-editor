import styled from 'styled-components';

export const AppShell = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100vw;
  background: ${({ theme }) => theme.colors.bgApp};
`;

export const Body = styled.div`
  flex: 1;
  display: flex;
  min-height: 0;
`;
