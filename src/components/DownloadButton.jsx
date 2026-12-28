import { useEffect, useRef, useState } from 'react';
import { FiCheck, FiDownload, FiLoader, FiAlertCircle } from 'react-icons/fi';

/** Animates a real file fetch. Success means handed to the browser, not saved to disk. */
export default function DownloadButton({ href, label = 'Download resume', className = 'btn-outline', filename = 'Salman_Faris_N_Resume.pdf' }) {
  const [state, setState] = useState('idle');
  const [progress, setProgress] = useState(null);
  const controller = useRef(null);
  const resetTimer = useRef(null);
  const objectUrl = useRef(null);

  useEffect(() => () => {
    controller.current?.abort();
    clearTimeout(resetTimer.current);
    if (objectUrl.current) URL.revokeObjectURL(objectUrl.current);
  }, []);

  const download = async () => {
    if (state === 'loading') return;
    clearTimeout(resetTimer.current);
    if (objectUrl.current) URL.revokeObjectURL(objectUrl.current);
    const abort = new AbortController();
    controller.current = abort;
    setState('loading');
    setProgress(null);
    try {
      const response = await fetch(href, { signal: abort.signal });
      if (!response.ok) throw new Error('Download unavailable');
      if (!response.headers.get('content-type')?.includes('application/pdf')) throw new Error('Expected PDF document');
      const length = Number(response.headers.get('content-length'));
      let blob;
      if (response.body) {
        const reader = response.body.getReader();
        const chunks = [];
        let received = 0;
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          chunks.push(value);
          received += value.byteLength;
          if (length > 0) setProgress(Math.min(100, Math.round(received / length * 100)));
        }
        blob = new Blob(chunks, { type: 'application/pdf' });
      } else blob = await response.blob();
      if (!blob.size) throw new Error('Empty document');
      objectUrl.current = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = objectUrl.current;
      anchor.download = filename;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      setState('ready');
      setProgress(100);
      resetTimer.current = setTimeout(() => {
        setState('idle');
        URL.revokeObjectURL(objectUrl.current);
        objectUrl.current = null;
      }, 3500);
    } catch {
      if (!abort.signal.aborted) setState('error');
    }
  };

  return <span className="download-wrap">
    <button className={`${className} animated-download download-${state}`} onClick={download} disabled={state === 'loading'} aria-label={state === 'error' ? `Retry ${label.toLowerCase()}` : label} aria-busy={state === 'loading'}>
      <span className="download-icon" aria-hidden="true">{state === 'ready' ? <FiCheck /> : state === 'loading' ? <FiLoader /> : state === 'error' ? <FiAlertCircle /> : <FiDownload />}</span>
      <span>{state === 'loading' ? 'Preparing PDF…' : state === 'ready' ? 'Download started' : state === 'error' ? 'Retry download' : label}</span>
      {state === 'loading' && <span className={`download-progress ${progress === null ? 'indeterminate' : ''}`} style={progress === null ? undefined : { transform: `scaleX(${progress / 100})` }} aria-hidden="true" />}
      {state === 'ready' && <span className="download-sparks" aria-hidden="true">{Array.from({ length: 10 }, (_, i) => <i key={i} style={{ '--spark-angle': `${i * 36}deg`, '--spark-delay': `${i % 3 * 30}ms` }} />)}</span>}
    </button>
    <span className="sr-only" role="status">{state === 'loading' ? 'Retrieving PDF.' : state === 'ready' ? 'PDF handed to your browser. Your browser handles saving the file.' : state === 'error' ? 'Could not retrieve the PDF. Retry, or use the View resume link in Documents.' : ''}</span>
  </span>;
}
