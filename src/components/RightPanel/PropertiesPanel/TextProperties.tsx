import { useEditor } from '../../../store/editorStore';
import { txFocusProps } from '../../../store/transactions';
import { ELEMENT_KIND, type Id, type TextElement } from '../../../types';
import { SegmentedField } from './fields/SegmentedField';
import * as S from './styles';
import * as F from './fields/styles';
import { NumberField } from './fields/NumberField';

type Props = { id: Id };

const WEIGHT_OPTIONS = [
  { value: 400, label: 'Regular' },
  { value: 500, label: 'Medium' },
  { value: 600, label: 'Semi' },
  { value: 700, label: 'Bold' },
];

const ALIGN_OPTIONS: { value: TextElement['textAlign']; label: string }[] = [
  { value: 'left', label: 'Left' },
  { value: 'center', label: 'Center' },
  { value: 'right', label: 'Right' },
];

export function TextProperties({ id }: Props) {
  return (
    <S.Section>
      <TextContentControl id={id} />
      <S.Row>
        <FontSizeControl id={id} />
        <AlignControl id={id} />
      </S.Row>
      <WeightControl id={id} />
    </S.Section>
  );
}

function textEl(id: Id) {
  return (s: ReturnType<typeof useEditor.getState>): TextElement | undefined => {
    const el = s.elements.find((e) => e.id === id);
    return el?.kind === ELEMENT_KIND.TEXT ? el : undefined;
  };
}

function TextContentControl({ id }: Props) {
  const text = useEditor((s) => textEl(id)(s)?.text ?? '');
  const updateElement = useEditor((s) => s.updateElement);
  return (
    <F.FieldLabel>
      Text
      <F.Textarea
        value={text}
        onChange={(e) => updateElement(id, { text: e.target.value })}
        {...txFocusProps}
      />
    </F.FieldLabel>
  );
}

function FontSizeControl({ id }: Props) {
  const value = useEditor((s) => textEl(id)(s)?.fontSize ?? 0);
  const updateElement = useEditor((s) => s.updateElement);
  return (
    <NumberField
      label="Size"
      value={value}
      min={1}
      onChange={(fontSize) => updateElement(id, { fontSize })}
    />
  );
}

function AlignControl({ id }: Props) {
  const value = useEditor((s) => textEl(id)(s)?.textAlign ?? 'left');
  const updateElement = useEditor((s) => s.updateElement);
  return (
    <SegmentedField
      label="Align"
      value={value}
      options={ALIGN_OPTIONS}
      onChange={(textAlign) => updateElement(id, { textAlign })}
    />
  );
}

function WeightControl({ id }: Props) {
  const value = useEditor((s) => textEl(id)(s)?.fontWeight ?? 400);
  const updateElement = useEditor((s) => s.updateElement);
  return (
    <SegmentedField
      label="Weight"
      value={value}
      options={WEIGHT_OPTIONS}
      onChange={(fontWeight) => updateElement(id, { fontWeight })}
    />
  );
}
