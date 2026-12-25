import { useApp } from '../platform/store';

export function Notice() {
  const notice = useApp((s) => s.notice);
  const dismiss = useApp((s) => s.dismiss);
  return (
    <div className="notice-region" role="status" aria-live="polite">
      {notice && (
        <div className={`notice ${notice.kind}`}>
          <span>{notice.text}</span>
          <button onClick={dismiss}>Dismiss</button>
        </div>
      )}
    </div>
  );
}
