/** A deterministic presentation crop: original screenshot pixels and source files are unchanged. */
export default function ScreenshotCrop({ src, crop, alt = '', loading = 'lazy' }) {
  if (!crop) return <img src={src} alt={alt} loading={loading} />;
  return <div className="screenshot-crop" style={{ aspectRatio: `${crop.width} / ${crop.height}` }}>
    <img src={src} alt={alt} loading={loading} width={1920} height={1080} style={{ width: `${1920 / crop.width * 100}%`, height: `${1080 / crop.height * 100}%`, left: `${-crop.x / crop.width * 100}%`, top: `${-crop.y / crop.height * 100}%` }} />
  </div>;
}
