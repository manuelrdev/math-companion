import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import type { ReleaseInfo } from '../platform/api';
import { useApp } from '../platform/store';
import { testShell } from './testShell';
import { UpdateButton } from './UpdateButton';

const shell = testShell();
const PAGE = 'https://github.com/manuelrdev/math-companion/releases/tag/v0.3.0';
const release = (latestVersion: string): ReleaseInfo => ({
  currentVersion: '0.2.0', latestVersion, available: latestVersion !== '0.2.0', notes: 'Faster graphs', publishedAt: '2027-01-20T00:00:00Z', releaseUrl: PAGE, canAutoInstall: false,
});
const unsigned = () => { throw new Error('updater plugin not found'); };
const open = async () => { render(<UpdateButton />); await userEvent.click(screen.getByRole('button', { name: 'Updates' })); };

it('without a signing key, compares versions and opens the download page', async () => {
  shell.respond['plugin:updater|check'] = unsigned;
  shell.respond.github_check_release = () => release('0.3.0');
  await open();
  expect(await screen.findByText('Version 0.3.0 is available.')).toBeTruthy();
  expect(screen.getByText('Faster graphs')).toBeTruthy();
  await userEvent.click(screen.getByRole('button', { name: 'Download from GitHub' }));
  await waitFor(() => expect(shell.called('plugin:opener|open_url')).toMatchObject([{ url: PAGE }]));
  expect(shell.called('data_auto_backup')).toEqual([]);
});

it('says when the version is the latest', async () => {
  shell.respond['plugin:updater|check'] = unsigned;
  shell.respond.github_check_release = () => release('0.2.0');
  await open();
  expect(await screen.findByText('You have the latest version (0.2.0).')).toBeTruthy();
});

const signed = { rid: 1, currentVersion: '0.2.0', version: '0.3.0', body: 'Signed notes', rawJson: {} };

it('backs up before it installs a signed update, then restarts', async () => {
  shell.respond['plugin:updater|check'] = () => signed;
  await open();
  await userEvent.click(await screen.findByRole('button', { name: 'Install and restart' }));
  await waitFor(() => expect(shell.called('plugin:process|restart')).toHaveLength(1));
  const order = shell.calls.map(([c]) => c).filter((c) => /backup|download_and_install|restart/.test(c));
  expect(order).toEqual(['data_auto_backup', 'plugin:updater|download_and_install', 'plugin:process|restart']);
});

it('does not install when the backup fails', async () => {
  shell.respond['plugin:updater|check'] = () => signed;
  shell.respond.data_auto_backup = () => { throw new Error('disk full'); };
  await open();
  await userEvent.click(await screen.findByRole('button', { name: 'Install and restart' }));
  expect((await screen.findByRole('alert')).textContent).toBe('disk full');
  expect(shell.called('plugin:updater|download_and_install')).toEqual([]);
});

it('explains a failed check, and a quiet one shows no message', async () => {
  shell.respond['plugin:updater|check'] = unsigned;
  shell.respond.github_check_release = () => { throw new Error('Could not reach GitHub'); };
  await useApp.getState().checkForUpdates(true);
  expect(useApp.getState()).toMatchObject({ notice: null, update: { status: 'error' } });
  await open();
  expect((await screen.findByRole('alert')).textContent).toBe('Could not reach GitHub');
});
