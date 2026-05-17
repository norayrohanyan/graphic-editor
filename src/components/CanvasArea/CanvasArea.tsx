import * as S from './styles';

export function CanvasArea() {
  return (
    <S.Workspace>
      <S.Scroll>
        <S.ArtboardWrap>
          <S.Artboard style={{ width: 800, height: 600 }}>
            <S.Empty>Your design starts here</S.Empty>
          </S.Artboard>
        </S.ArtboardWrap>
      </S.Scroll>

      <S.StatusBar>
        <S.Size>800 × 600 px</S.Size>
        <S.Zoom>
          <S.ZoomBtn title="Zoom out">−</S.ZoomBtn>
          <S.ZoomValue>100%</S.ZoomValue>
          <S.ZoomBtn title="Zoom in">+</S.ZoomBtn>
        </S.Zoom>
      </S.StatusBar>
    </S.Workspace>
  );
}
