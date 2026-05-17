import { useMemo } from 'react';
import { useEditor } from '../../../../store/editorStore';
import { TEMPLATES, type Template } from '../../../../templates/templates';
import { ELEMENT_KIND, type CanvasElement } from '../../../../types';
import * as S from './styles';

export function TemplatesPanel() {
  const loadDocument = useEditor((s) => s.loadDocument);

  const onClick = (t: Template) => {
    const hasElements = useEditor.getState().elements.length > 0;
    if (hasElements && !window.confirm('Replace your current design with this template?')) {
      return;
    }
    loadDocument({ width: t.width, height: t.height }, t.build());
  };

  return (
    <S.List>
      {TEMPLATES.map((t) => (
        <S.Card key={t.id} onClick={() => onClick(t)} title={`Apply "${t.name}"`}>
          <S.Frame>
            <TemplatePreview template={t} />
          </S.Frame>
          <S.Meta>
            <S.Name>{t.name}</S.Name>
            <S.Dim>
              {t.width} × {t.height}
            </S.Dim>
          </S.Meta>
        </S.Card>
      ))}
    </S.List>
  );
}

function TemplatePreview({ template }: { template: Template }) {
  const elements = useMemo(() => template.build(), [template]);
  const FRAME_W = 220;
  const FRAME_H = 138;
  const scale = Math.min(FRAME_W / template.width, FRAME_H / template.height);
  const w = template.width * scale;
  const h = template.height * scale;

  return (
    <S.Stage style={{ width: w, height: h }}>
      {elements.map((el) => (
        <MiniElement key={el.id} el={el} scale={scale} />
      ))}
    </S.Stage>
  );
}

function MiniElement({ el, scale }: { el: CanvasElement; scale: number }) {
  const style: React.CSSProperties = {
    position: 'absolute',
    left: el.x * scale,
    top: el.y * scale,
    width: el.width * scale,
    height: el.height * scale,
    opacity: el.opacity,
    transform: el.rotation ? `rotate(${el.rotation}deg)` : undefined,
    transformOrigin: 'center center',
  };

  switch (el.kind) {
    case ELEMENT_KIND.RECT:
      return (
        <div
          style={{
            ...style,
            background: el.fill,
            borderRadius: el.cornerRadius * scale,
          }}
        />
      );
    case ELEMENT_KIND.CIRCLE:
      return <div style={{ ...style, background: el.fill, borderRadius: '50%' }} />;
    case ELEMENT_KIND.TEXT:
      return (
        <div
          style={{
            ...style,
            color: el.fill,
            fontSize: el.fontSize * scale,
            fontFamily: el.fontFamily,
            fontWeight: el.fontWeight,
            textAlign: el.textAlign,
            lineHeight: 1.1,
            display: 'flex',
            alignItems: 'center',
            justifyContent:
              el.textAlign === 'center'
                ? 'center'
                : el.textAlign === 'right'
                  ? 'flex-end'
                  : 'flex-start',
            whiteSpace: 'pre-wrap',
            overflow: 'hidden',
          }}
        >
          {el.text}
        </div>
      );
    case ELEMENT_KIND.IMAGE:
      return <img src={el.src} alt="" style={{ ...style, objectFit: 'cover' }} />;
  }
}
