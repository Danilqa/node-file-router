import React, { memo } from 'react';
import Link from '@docusaurus/Link';
import { usePluginData } from '@docusaurus/useGlobalData';
import { formatDownloads } from './format-downloads';

import './downloads-badge.styles.scss';

interface NpmDownloads {
  total: number;
}

export const DownloadsBadge = memo(() => {
  const { total } = usePluginData('npm-downloads') as NpmDownloads;
  const count = formatDownloads(total);

  return (
    <Link
      className='downloads-badge'
      href='https://www.npmjs.com/package/node-file-router'
      aria-label={`${count} downloads on npm`}>
      <svg
        className='downloads-badge__icon'
        viewBox='0 0 24 24'
        aria-hidden='true'
        focusable='false'>
        <path
          d='M12 3v12m0 0-5-5m5 5 5-5M4 20h16'
          fill='none'
          stroke='currentColor'
          strokeWidth='2.2'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
      </svg>
      <span className='downloads-badge__count'>{count}</span>
      <span className='downloads-badge__divider'/>
      <span className='downloads-badge__label'>downloads<br/>on npm</span>
    </Link>
  );
});

DownloadsBadge.displayName = 'DownloadsBadge';
