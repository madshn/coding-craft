export type WatcherConfig = {
  path: string;
  recursive: boolean;
};

export async function startWatcher(config: WatcherConfig): Promise<void> {
  const response = await fetch('/api/watcher', {
    method: 'POST',
    body: JSON.stringify(config),
  });
  await response.json();
}
