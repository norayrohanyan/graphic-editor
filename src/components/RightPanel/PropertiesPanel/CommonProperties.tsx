import { useEditor } from '../../../store/editorStore';
import { ELEMENT_KIND, type Id } from '../../../types';
import { NumberField } from './fields/NumberField';
import { SliderField } from './fields/SliderField';
import { ColorField } from './fields/ColorField';
import * as S from './styles';

type Props = { id: Id };

export function CommonProperties({ id }: Props) {
  return (
    <>
      <S.Section>
        <S.Row>
          <XControl id={id} />
          <YControl id={id} />
        </S.Row>
        <S.Row>
          <WidthControl id={id} />
          <HeightControl id={id} />
        </S.Row>
        <RotationControl id={id} />
      </S.Section>

      <S.Section>
        <OpacityControl id={id} />
        <FillControl id={id} />
      </S.Section>
    </>
  );
}

// ── Per-field controls. Each subscribes to a single primitive value. ────────

function XControl({ id }: Props) {
  const value = useEditor((s) => s.elements.find((e) => e.id === id)?.x ?? 0);
  const updateElement = useEditor((s) => s.updateElement);
  return <NumberField label="X" value={value} onChange={(x) => updateElement(id, { x })} />;
}

function YControl({ id }: Props) {
  const value = useEditor((s) => s.elements.find((e) => e.id === id)?.y ?? 0);
  const updateElement = useEditor((s) => s.updateElement);
  return <NumberField label="Y" value={value} onChange={(y) => updateElement(id, { y })} />;
}

function WidthControl({ id }: Props) {
  const value = useEditor((s) => s.elements.find((e) => e.id === id)?.width ?? 0);
  const updateElement = useEditor((s) => s.updateElement);
  return (
    <NumberField label="Width" value={value} min={1} onChange={(width) => updateElement(id, { width })} />
  );
}

function HeightControl({ id }: Props) {
  const value = useEditor((s) => s.elements.find((e) => e.id === id)?.height ?? 0);
  const updateElement = useEditor((s) => s.updateElement);
  return (
    <NumberField label="Height" value={value} min={1} onChange={(height) => updateElement(id, { height })} />
  );
}

function RotationControl({ id }: Props) {
  const value = useEditor((s) => s.elements.find((e) => e.id === id)?.rotation ?? 0);
  const updateElement = useEditor((s) => s.updateElement);
  return (
    <NumberField label="Rotation" value={value} onChange={(rotation) => updateElement(id, { rotation })} />
  );
}

function OpacityControl({ id }: Props) {
  const value = useEditor((s) => s.elements.find((e) => e.id === id)?.opacity ?? 1);
  const updateElement = useEditor((s) => s.updateElement);
  return (
    <SliderField
      label="Opacity"
      value={Math.round(value * 100)}
      min={0}
      max={100}
      unit="%"
      onChange={(v) => updateElement(id, { opacity: v / 100 })}
    />
  );
}

function FillControl({ id }: Props) {
  const value = useEditor((s) => {
    const el = s.elements.find((e) => e.id === id);
    if (!el || el.kind === ELEMENT_KIND.IMAGE) return null;
    return el.fill;
  });
  const updateElement = useEditor((s) => s.updateElement);
  // Images don't have a fill — skip the control entirely.
  if (value === null) return null;
  return <ColorField label="Fill" value={value} onChange={(fill) => updateElement(id, { fill })} />;
}
