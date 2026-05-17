import { useEditor } from '../../../../store/editorStore';
import * as S from './styles';

export function UploadsPanel() {
  const addImage = useEditor((s) => s.addImage);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') addImage(reader.result);
    };
    reader.readAsDataURL(file);
    // Reset value so re-uploading the same file fires onChange again.
    e.target.value = '';
  };

  return (
    <S.Wrapper>
      <S.UploadBtn>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" y1="3" x2="12" y2="15" />
        </svg>
        Upload an image
        <input type="file" accept="image/*" onChange={onFileChange} />
      </S.UploadBtn>
      <S.Hint>PNG, JPG, GIF, SVG — up to a few MB</S.Hint>
    </S.Wrapper>
  );
}
