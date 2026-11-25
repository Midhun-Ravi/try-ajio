import { cleanup } from '@testing-library/react';
import { afterEach, beforeAll } from 'vitest';

beforeAll(() => {
  window.scrollTo = () => {};
});

afterEach(() => {
  cleanup();
});
