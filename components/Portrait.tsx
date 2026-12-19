import { portraits } from '@/lib/site';
import styles from './Portrait.module.css';

type Props = { id: string; sizes: string; priority?: boolean; decorative?: boolean };

export default function Portrait({ id, sizes, priority = false, decorative = false }: Props) {
  const portrait = portraits.find((item) => item.id === id);
  if (!portrait) return null;

  return (
    <div className={`${styles.portrait} ${styles[portrait.finish]}`}>
      <img
        src={`/portraits/${id}-480.webp`}
        srcSet={`/portraits/${id}-480.webp 480w, /portraits/${id}-1000.webp ${portrait.maxWidth}w`}
        sizes={sizes}
        width={1000}
        height={1414}
        alt={decorative ? '' : portrait.alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        draggable={false}
      />
    </div>
  );
}
