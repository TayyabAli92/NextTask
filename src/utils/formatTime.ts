export function formatTimeAgo(timestamp: number): string {
  const now = Date.now();
  const diff = now - timestamp;
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 0) {
    return `Added ${days} ${days === 1 ? 'day' : 'days'} ago`;
  }
  if (hours > 0) {
    return `Added ${hours} ${hours === 1 ? 'hour' : 'hours'} ago`;
  }
  if (minutes > 0) {
    return `Added ${minutes} ${minutes === 1 ? 'minute' : 'minutes'} ago`;
  }
  return 'Added just now';
}

