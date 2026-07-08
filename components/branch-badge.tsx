import metadata from '../docs-site-metadata.json';

export function BranchBadge() {
  return (
    <span style={{ fontSize: '0.85em', opacity: 0.7 }}>
      Branch: <code>{metadata.branch}</code> · Updated: {metadata.lastUpdated}
    </span>
  );
}
