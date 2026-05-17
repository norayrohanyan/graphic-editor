import styled from 'styled-components';

const Shell = styled.div`
  height: 100vh;
  width: 100vw;
  background: ${({ theme }) => theme.colors.bgApp};
`;

export default function App() {
  return <Shell />;
}
