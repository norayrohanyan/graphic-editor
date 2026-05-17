import { useEditor } from './editorStore';

const begin = () => useEditor.getState().beginTransaction();
const end = () => useEditor.getState().endTransaction();

export const tx = { begin, end };

// For inputs the user types into / focuses: one entry per focused session.
export const txFocusProps = {
  onFocus: begin,
  onBlur: end,
};

// For pointer-driven gestures (slider drag, custom drags): one entry per
// pointerdown → pointerup cycle.
export const txPointerProps = {
  onPointerDown: begin,
  onPointerUp: end,
  onPointerCancel: end,
};
