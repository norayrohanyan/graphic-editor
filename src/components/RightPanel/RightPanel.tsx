import { PropertiesPanel } from './PropertiesPanel/PropertiesPanel';
import * as S from './styles';

export function RightPanel() {
  return (
    <S.Panel>
      <S.SectionHeader>
        <S.Title>Properties</S.Title>
      </S.SectionHeader>
      <PropertiesPanel />
    </S.Panel>
  );
}
