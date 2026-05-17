import { useEditor } from '../../../store/editorStore';
import * as S from './styles';

export function StatusBar() {
  const artboard = useEditor((s) => s.artboard);
  const zoomIn = useEditor((s) => s.zoomIn);
  const zoomOut = useEditor((s) => s.zoomOut);
  const resetView = useEditor((s) => s.resetView);

  return (
    <S.Bar>
      <S.Size>
        {artboard.width} × {artboard.height} px
      </S.Size>
      <S.Hint>
        <kbd>Space</kbd> + drag to pan · <kbd>⌘</kbd> + scroll to zoom
      </S.Hint>
      <S.Zoom>
        <S.ZoomBtn title="Zoom out (⌘−)" onClick={zoomOut}>
          −
        </S.ZoomBtn>
        <ZoomPercent onClick={resetView} />
        <S.ZoomBtn title="Zoom in (⌘+)" onClick={zoomIn}>
          +
        </S.ZoomBtn>
      </S.Zoom>
    </S.Bar>
  );
}

function ZoomPercent({ onClick }: { onClick: () => void }) {
  const zoom = useEditor((s) => s.zoom);
  return (
    <S.ZoomValue title="Fit (⌘0)" onClick={onClick}>
      {Math.round(zoom * 100)}%
    </S.ZoomValue>
  );
}
