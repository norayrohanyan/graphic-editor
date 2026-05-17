import * as S from './styles';

export function RightPanel() {
  return (
    <S.Panel>
      <S.Section>
        <S.Title>Design</S.Title>
        <S.Hint>Select an element to edit its properties.</S.Hint>
      </S.Section>

      <S.Divider />

      <S.Section>
        <S.Row>
          <S.Title>Layers</S.Title>
        </S.Row>
        <S.Hint>No layers yet.</S.Hint>
      </S.Section>
    </S.Panel>
  );
}
