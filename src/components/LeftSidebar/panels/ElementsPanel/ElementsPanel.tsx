import { useEditor } from '../../../../store/editorStore';
import { DECORATIVE, svgToDataUrl } from '../../../../elements/decorative';
import * as S from './styles';

export function ElementsPanel() {
  const addImage = useEditor((s) => s.addImage);

  return (
    <S.Grid>
      {DECORATIVE.map((g) => (
        <S.Tile
          key={g.id}
          title={g.name}
          onClick={() => addImage(svgToDataUrl(g.svg))}
          dangerouslySetInnerHTML={{ __html: g.svg }}
        />
      ))}
    </S.Grid>
  );
}
