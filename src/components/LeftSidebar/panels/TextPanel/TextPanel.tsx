import { useEditor } from '../../../../store/editorStore';
import { ELEMENT_KIND } from '../../../../types';
import * as S from './styles';

export function TextPanel() {
  const addElement = useEditor((s) => s.addElement);

  return (
    <S.TextOptionList>
      <S.TextOption
        onClick={() => addElement(ELEMENT_KIND.TEXT)}
        style={{ fontSize: 22, fontWeight: 600 }}
      >
        Add a text box
      </S.TextOption>
    </S.TextOptionList>
  );
}
