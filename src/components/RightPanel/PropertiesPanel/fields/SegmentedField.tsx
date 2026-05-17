import styled from 'styled-components';
import * as S from './styles';

const Group = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(0, 1fr));
  gap: 4px;
  padding: 3px;
  background: ${({ theme }) => theme.colors.bgApp};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.sm};
`;

const Segment = styled.button<{ $active: boolean }>`
  padding: 6px 8px;
  border: none;
  border-radius: 4px;
  background: ${({ $active, theme }) =>
    $active ? theme.colors.bgSurface : 'transparent'};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.text : theme.colors.textMuted};
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  display: grid;
  place-items: center;
  transition: background 0.15s, color 0.15s;
  box-shadow: ${({ $active, theme }) => ($active ? theme.shadows.sm : 'none')};

  &:hover {
    color: ${({ theme }) => theme.colors.text};
  }
`;

type Option<T extends string | number> = { value: T; label: React.ReactNode };

type Props<T extends string | number> = {
  label: string;
  value: T;
  options: Option<T>[];
  onChange: (value: T) => void;
};

export function SegmentedField<T extends string | number>({
  label,
  value,
  options,
  onChange,
}: Props<T>) {
  return (
    <S.FieldLabel>
      {label}
      <Group>
        {options.map((opt) => (
          <Segment
            key={String(opt.value)}
            type="button"
            $active={opt.value === value}
            onClick={() => onChange(opt.value)}
          >
            {opt.label}
          </Segment>
        ))}
      </Group>
    </S.FieldLabel>
  );
}
