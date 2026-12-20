import { useEffect, useState } from 'react';

export default function WalletImage({ src, alt, ...props }) {
  const [image, setImage] = useState(null);
  const privatePath = src?.startsWith('/api/wallet-manager/images/');
  useEffect(() => {
    if (!privatePath) return;
    const controller = new AbortController();
    let url;
    fetch(import.meta.env.VITE_BASE_URL + src, {
      headers: { Authorization: 'Bearer ' + localStorage.getItem('token') },
      redirect: 'error',
      signal: controller.signal,
    }).then(response => {
      if (!response.ok) throw new Error('Image unavailable');
      return response.blob();
    }).then(blob => {
      if (controller.signal.aborted) return;
      url = URL.createObjectURL(blob);
      setImage({ src, url });
    }).catch(() => {
      if (!controller.signal.aborted) setImage({ src, url: null });
    });
    return () => {
      controller.abort();
      if (url) URL.revokeObjectURL(url);
    };
  }, [privatePath, src]);
  if (!privatePath) return src ? <img {...props} src={src} alt={alt} /> : null;
  if (image?.src !== src) return <span>Loading image...</span>;
  return image.url ? <img {...props} src={image.url} alt={alt} /> : <span>Image unavailable</span>;
}
