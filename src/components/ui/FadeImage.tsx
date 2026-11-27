import { useEffect, useRef, useState, type ImgHTMLAttributes } from 'react';
import styles from './FadeImage.module.css';

export function FadeImage({ className, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (ref.current?.complete) setLoaded(true);
  }, []);

  return (
    <img
      ref={ref}
      className={`${styles.img} ${loaded ? styles.loaded : ''} ${className ?? ''}`}
      onLoad={() => setLoaded(true)}
      onError={() => setLoaded(true)}
      {...props}
    />
  );
}
