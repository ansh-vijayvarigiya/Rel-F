import React from 'react';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

export default function DashboardSkeleton() {
  const rowStyle = {
    display: 'flex',
    gap: '1.5rem',
    marginBottom: '1.5rem',
  };

  return (
    <SkeletonTheme baseColor="#e0e0e0" highlightColor="#f5f5f5">
      <div>
        <Skeleton height={35} width={250} style={{ marginBottom: '1.5rem' }} />
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '3rem' }}>
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} style={{ flex: 1 }}><Skeleton height={100} /></div>
          ))}
        </div>
      </div>
      <div>
        <Skeleton height={35} width={250} style={{ marginBottom: '1.5rem' }} />
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '3rem' }}>
          {Array.from({ length: 7 }).map((_, index) => (
            <div key={index} style={{ flex: 1 }}><Skeleton height={100} /></div>
          ))}
        </div>
      </div>
      <div>
        <Skeleton height={35} width={250} style={{ marginBottom: '1.5rem' }} />
        <div style={rowStyle}>
            <div style={{ flex: 1 }}><Skeleton height={300} /></div>
            <div style={{ flex: 1 }}><Skeleton height={300} /></div>
        </div>
      </div>
    </SkeletonTheme>
  );
}