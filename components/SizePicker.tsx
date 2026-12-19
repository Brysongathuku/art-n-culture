'use client';

import { useEffect, useState, type ChangeEvent } from 'react';
import { formatPrice, site, sizeLabel, sizes, whatsappLink, type SizeId } from '@/lib/site';
import styles from './SizePicker.module.css';

const WALL_WIDTH_CM = 370;

type Photo = { url: string; landscape: boolean };

type Props = { selected: SizeId; onSelect: (size: SizeId) => void };

export default function SizePicker({ selected, onSelect }: Props) {
  const [photo, setPhoto] = useState<Photo | null>(null);
  const [error, setError] = useState('');

  useEffect(() => () => { if (photo) URL.revokeObjectURL(photo.url); }, [photo]);

  const size = sizes.find((item) => item.id === selected) ?? sizes[2];
  const width = photo?.landscape ? size.height : size.width;
  const height = photo?.landscape ? size.width : size.height;
  const toWall = (cm: number) => `${(cm / WALL_WIDTH_CM) * 100}cqw`;

  const choosePhoto = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      setError('');
      setPhoto({ url, landscape: image.naturalWidth > image.naturalHeight });
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      setError('That file could not be opened. Choose a JPG or PNG photo.');
    };
    image.src = url;
  };

  const message = photo
    ? `Hi ${site.name}, I'd like an ${size.id} portrait (${formatPrice(size.price)}). I'm sending my photo now.`
    : `Hi ${site.name}, I'd like an ${size.id} portrait (${formatPrice(size.price)}).`;

  return (
    <div id="wall" className={`wrap ${styles.grid}`}>
      <div className={styles.controls}>
        <h3>See it on the wall before you pay</h3>
        <fieldset className={styles.sizes}>
          <legend className="visually-hidden">Portrait size</legend>
          {sizes.map((item) => (
            <label key={item.id}>
              <input
                type="radio"
                name="size"
                value={item.id}
                checked={item.id === selected}
                onChange={() => onSelect(item.id)}
              />
              {item.id}
            </label>
          ))}
        </fieldset>
        <p className={styles.choice} aria-live="polite">
          <strong>{formatPrice(size.price)}</strong>
          <span>{size.id} portrait, {sizeLabel(size)}</span>
        </p>
        <a className="button" href={whatsappLink(message)}>Order {size.id} on WhatsApp</a>
      </div>
      <div>
        <div className={styles.room}>
          <img className={styles.scene} src="/sitting-room.webp" width={1480} height={1110} alt="" loading="lazy" />
          <div className={styles.frame} style={{ width: toWall(width), height: toWall(height) }}>
            <img
              src={photo?.url ?? '/portraits/pleated-dress-1000.webp'}
              alt={photo ? `Your photo shown as an ${size.id} portrait` : `Sample portrait shown at ${size.id} size above a sofa`}
            />
          </div>
        </div>
        <div className={styles.upload}>
          <label className={styles.file}>
            <input type="file" accept="image/*" onChange={choosePhoto} />
            {photo ? 'Change photo' : 'Try your own photo'}
          </label>
          <p role="status">
            {error || (photo ? 'Looking good. Remember to attach this photo in the chat.' : 'Your photo stays on your device. Sizes are to scale. The sofa is 2.2 metres wide.')}
          </p>
        </div>
      </div>
  </div>
  );
}
