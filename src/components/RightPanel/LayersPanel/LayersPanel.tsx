import { useState } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useEditor } from '../../../store/editorStore';
import type { Id } from '../../../types';
import { LayerRow } from './LayerRow/LayerRow';
import * as S from './styles';

export function LayersPanel() {
  const ids = useEditor(useShallow((s) => s.elements.map((e) => e.id)));
  const reorderElement = useEditor((s) => s.reorderElement);

  const [draggingId, setDraggingId] = useState<Id | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);

  const display = [...ids].reverse();
  const toStoreIndex = (displayIndex: number) => ids.length - 1 - displayIndex;

  if (ids.length === 0) {
    return <S.Empty>No layers yet. Add a shape or text.</S.Empty>;
  }

  return (
    <S.List
      onDragOver={(e) => e.preventDefault()}
      onDrop={() => {
        if (draggingId && overIndex !== null) {
          reorderElement(draggingId, toStoreIndex(overIndex));
        }
        setDraggingId(null);
        setOverIndex(null);
      }}
    >
      {display.map((id, i) => (
        <div
          key={id}
          onDragOver={(e) => {
            e.preventDefault();
            setOverIndex(i);
          }}
        >
          <S.DropZone $active={draggingId !== null && overIndex === i && draggingId !== id} />
          <LayerRow
            id={id}
            isDragging={draggingId === id}
            onDragStart={() => setDraggingId(id)}
            onDragEnd={() => {
              setDraggingId(null);
              setOverIndex(null);
            }}
          />
        </div>
      ))}
    </S.List>
  );
}
