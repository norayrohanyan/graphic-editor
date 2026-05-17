import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';
import { useEditor } from '../store/editorStore';

export type ExportFormat = 'png' | 'pdf';

export async function exportArtboard(
  format: ExportFormat,
  filename = 'design',
): Promise<void> {
  const node = document.querySelector('[data-artboard="canvas"]') as HTMLElement | null;
  if (!node) return;

  const { selectElement } = useEditor.getState();
  const previousSelected = useEditor.getState().selectedId;

  selectElement(null);
  await waitFrames(2);

  try {
    const { artboard } = useEditor.getState();
    const dataUrl = await toPng(node, {
      pixelRatio: 2,
      width: artboard.width,
      height: artboard.height,
      cacheBust: true,
    });

    if (format === 'png') {
      downloadDataUrl(dataUrl, `${filename}.png`);
    } else {
      const pdf = new jsPDF({
        orientation: artboard.width > artboard.height ? 'landscape' : 'portrait',
        unit: 'px',
        format: [artboard.width, artboard.height],
        hotfixes: ['px_scaling'],
      });
      pdf.addImage(dataUrl, 'PNG', 0, 0, artboard.width, artboard.height);
      pdf.save(`${filename}.pdf`);
    }
  } finally {
    selectElement(previousSelected);
  }
}

function downloadDataUrl(dataUrl: string, filename: string) {
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = filename;
  a.click();
}

function waitFrames(n: number): Promise<void> {
  return new Promise((resolve) => {
    let remaining = n;
    const tick = () => {
      remaining -= 1;
      if (remaining <= 0) resolve();
      else requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}
