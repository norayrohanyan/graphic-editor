import * as S from './styles';
import { Header } from './components/Header/Header';
import { LeftSidebar } from './components/LeftSidebar/LeftSidebar';
import { CanvasArea } from './components/CanvasArea/CanvasArea';
import { RightPanel } from './components/RightPanel/RightPanel';

export default function App() {
  return (
    <S.AppShell>
      <Header />
      <S.Body>
        <LeftSidebar />
        <CanvasArea />
        <RightPanel />
      </S.Body>
    </S.AppShell>
  );
}
