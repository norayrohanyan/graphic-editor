import styled from 'styled-components';
import { txFocusProps, txPointerProps } from '../../../../store/transactions';
import * as S from './styles';

const Row = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const Range = styled.input.attrs({ type: 'range' })`
  flex: 1;
  accent-color: ${({ theme }) => theme.colors.accent};
`;

const Value = styled.span`
  min-width: 36px;
  text-align: right;
  font-size: 12px;
  color: ${({ theme }) => theme.colors.text};
  font-variant-numeric: tabular-nums;
`;

type Props = {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
};

export function SliderField({ label, value, onChange, min = 0, max = 100, step = 1, unit = '' }: Props) {
  return (
    <S.FieldLabel>
      {label}
      <Row>
        <Range
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={(e) => onChange(Number(e.target.value))}
          {...txFocusProps}
          {...txPointerProps}
        />
        <Value>
          {Math.round(value)}
          {unit}
        </Value>
      </Row>
    </S.FieldLabel>
  );
}
