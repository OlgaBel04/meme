import { useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Container, Button } from 'react-bootstrap';
import Text from '../components/Text.tsx';
import * as htmlToImage from 'html-to-image';

const Edit = () => {
  const [searchParams] = useSearchParams();
  const memeRef = useRef<HTMLDivElement>(null);

  const imageUrl = searchParams.get('url') ?? '';
  const imageWidth = Number(searchParams.get('width') ?? 500);

  const handleDownload = async () => {
    if (memeRef.current) {
      const dataUrl = await htmlToImage.toJpeg(memeRef.current, { width: imageWidth });
      const link = document.createElement('a');
      link.download = 'meme.jpg';
      link.href = dataUrl;
      link.click();
    }
  };

  return (
    <Container>
      <div ref={memeRef} style={{ position: 'relative', width: `${imageWidth}px` }}>
        <img src={imageUrl} alt="Meme" style={{ width: '100%' }} />
        <Text />
      </div>
      <Button variant="success" style={{ marginTop: '20px' }} onClick={handleDownload}>
        Скачать мем
      </Button>
    </Container>
  );
};

export default Edit;