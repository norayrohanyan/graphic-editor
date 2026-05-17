import styled from 'styled-components';
import { txFocusProps } from '../../../../store/transactions';
import * as S from './styles';

const SWATCHES = [
  '#1c1c1e',
  '#ffffff',
  '#6b7280',
  '#ef4444',
  '#f59e0b',
  '#10b981',
  '#3b82f6',
  '#7c3aed',
  '#ec4899',
];

const Row = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const NativePicker = styled.input.attrs({ type: 'color' })`
  width: 32px;
  height: 32px;
  padding: 0;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.sm};
  background: transparent;
  cursor: pointer;
  flex-shrink: 0;

  &::-webkit-color-swatch-wrapper {
    padding: 2px;
  }
  &::-webkit-color-swatch {
    border: none;
    border-radius: 3px;
  }
`;

const HexInput = styled(S.TextInput)`
  text-transform: uppercase;
  flex: 1;
`;

const SwatchRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 6px;
`;

const Swatch = styled.button<{ $color: string; $active: boolean }>`
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: ${({ $color }) => $color};
  border: 1.5px solid
    ${({ $active, theme }) =>
      $active ? theme.colors.accent : theme.colors.border};
  cursor: pointer;
  transition: transform 0.1s;

  &:hover {
    transform: scale(1.1);
  }
`;

type Props = {
  label: string;
  value: string;
  onChange: (value: string) => void;
};

export function ColorField({ label, value, onChange }: Props) {
  return (
    <S.FieldLabel>
      {label}
      <Row>
        <NativePicker
          value={value}
          onChange={(e) => onChange(e.target.value)}
          {...txFocusProps}
        />
        <HexInput
          value={value}
          onChange={(e) => onChange(e.target.value)}
          {...txFocusProps}
        />
      </Row>
      <SwatchRow>
        {SWATCHES.map((c) => (
          <Swatch
            key={c}
            type="button"
            $color={c}
            $active={c.toLowerCase() === value.toLowerCase()}
            onClick={() => onChange(c)}
            aria-label={c}
          />
        ))}
      </SwatchRow>
    </S.FieldLabel>
  );
}
