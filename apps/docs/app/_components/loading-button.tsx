'use client';

import { useState } from 'react';
import { Button, type ButtonVariant } from '@vladimirmysko/stomme';
import { BookmarkIcon } from '@vladimirmysko/stomme/icons';

/** Loads for two seconds after a click; focus stays on the button meanwhile. */
export function LoadingButton({ variant }: { variant: ButtonVariant }) {
  const [loading, setLoading] = useState(false);
  return (
    <Button
      variant={variant}
      loading={loading}
      onClick={() => {
        setLoading(true);
        setTimeout(() => {
          setLoading(false);
        }, 2000);
      }}
    >
      <BookmarkIcon /> Bookmark
    </Button>
  );
}
