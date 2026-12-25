import { useState } from 'react';
import { api, type UpdateProgress } from '../platform/api';
import { run, useApp } from '../platform/store';
import { Modal } from './Modal';

const megabytes = (bytes: number) => `${(bytes / 1e6).toFixed(1)} MB`;

const PHASES: Record<UpdateProgress['phase'], string> = {
  'backing-up': 'Backing up your progress…', downloading: 'Downloading…', installing: 'Checking the signature and installing…', restarting: 'Restarting…',
};

export function UpdateButton() {
  const { status, info } = useApp((s) => s.update);
  const [open, setOpen] = useState(false);
  const label = status === 'installing' ? 'Updating…' : status === 'available' ? `Update to ${info!.latestVersion}` : 'Updates';
  return (
    <>
      <button className="update-button" data-available={status === 'available' || undefined} title="Look for a new version on GitHub" onClick={() => {
        setOpen(true);
        if (status !== 'available') run(() => useApp.getState().checkForUpdates(true));
      }}>{label}</button>
      {open && <UpdateDialog onClose={() => setOpen(false)} />}
    </>
  );
}

function UpdateDialog({ onClose }: { onClose: () => void }) {
  const { status, info, progress, error } = useApp((s) => s.update);
  const { checkForUpdates, installUpdate } = useApp.getState();
  const busy = status === 'checking' || status === 'installing';
  return (
    <Modal label="Updates" onClose={onClose} locked={status === 'installing'}>
      <h2>Updates</h2>
      {status === 'checking' && <p className="muted" role="status">Looking for a new version on GitHub…</p>}
      {status === 'up-to-date' && info && <p role="status">You have the latest version ({info.currentVersion}).</p>}
      {status === 'available' && info && (
        <>
          <p>
            <strong>Version {info.latestVersion} is available.</strong> You have {info.currentVersion}.
            {info.publishedAt && ` Released ${new Date(info.publishedAt).toLocaleDateString(undefined, { dateStyle: 'medium' })}.`}
          </p>
          {info.notes && <pre className="release-notes">{info.notes}</pre>}
          <p className="muted small">{info.canAutoInstall
            ? 'Your progress and notes are backed up first. The app restarts when it is done.'
            : 'The download page opens in your browser. Installing the new version keeps your progress and notes.'}</p>
        </>
      )}
      {status === 'installing' && (
        <div className="install" role="status">
          <p>{PHASES[progress?.phase ?? 'backing-up']}</p>
          {progress?.phase === 'downloading' && (
            <>
              <progress aria-label="Download" max={progress.total ?? undefined} value={progress.total ? progress.downloaded : undefined} />
              <small>{megabytes(progress.downloaded)}{progress.total && ` of ${megabytes(progress.total)}`}</small>
            </>
          )}
        </div>
      )}
      {status === 'error' && <p className="callout alert" role="alert">{error}</p>}
      <div className="row">
        {!busy && status !== 'available' && <button onClick={() => run(() => checkForUpdates(true))}>Check again</button>}
        {info && !busy && <button onClick={() => run(() => api.openLink(info.releaseUrl))}>View on GitHub</button>}
        <span className="spacer" />
        <button disabled={status === 'installing'} onClick={onClose}>Close</button>
        {status === 'available' && <button className="primary" onClick={() => run(installUpdate)}>{info!.canAutoInstall ? 'Install and restart' : 'Download from GitHub'}</button>}
      </div>
    </Modal>
  );
}
