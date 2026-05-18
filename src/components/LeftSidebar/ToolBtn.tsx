import { memo } from 'react';
import * as S from './styles';
import type { Tool, ToolDef } from './types';

type Props = {
  tool: ToolDef;
  active: boolean;
  onActivate: (id: Tool) => void;
};

export const ToolBtn = memo(function ToolBtn({ tool, active, onActivate }: Props) {
  return (
    <S.ToolBtn $active={active} onClick={() => onActivate(tool.id)} title={tool.label}>
      <S.ToolIcon>{tool.icon}</S.ToolIcon>
      <S.ToolLabel>{tool.label}</S.ToolLabel>
    </S.ToolBtn>
  );
});
