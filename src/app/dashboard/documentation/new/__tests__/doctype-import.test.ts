import { documentCategories } from '@/lib/doctype-structure';

describe('Doctype Structure', () => {
  it('should import document categories', () => {
    expect(documentCategories).toBeDefined();
    expect(documentCategories.length).toBeGreaterThan(0);
  });
});