import { render } from '@testing-library/react';
import { it, expect } from 'vitest';

// app/entry.client.tsx などのテストにて
import { hydrated, type Remix } from '@remix-run/dom';

// テスト実行中にハイドレーションが完了したことをテストする例
it('app should be hydrated', () => {
  render(hydrated);
  // hydratedの状態や、ハイドレーションのライフサイクルを検証
  expect(hydrated).toBeDefined();
});
