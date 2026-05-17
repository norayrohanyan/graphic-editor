import { txFocusProps } from '../../../../store/transactions';
import * as S from './styles';

type Props = {
  label: string;
  value: number;
  onChange: (value: number) => void;
  step?: number;
  min?: number;
  max?: number;
};

export function NumberField({ label, value, onChange, step = 1, min, max }: Props) {
  return (
    <S.FieldLabel>
      {label}
      <S.TextInput
        type="number"
        value={Math.round(value)}
        step={step}
        min={min}
        max={max}
        onChange={(e) => {
          const next = Number(e.target.value);
          if (!Number.isNaN(next)) onChange(next);
        }}
        {...txFocusProps}
      />
    </S.FieldLabel>
  );
}
