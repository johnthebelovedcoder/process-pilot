import { documentCategories } from '../lib/doctype-structure';

describe('Document Type Structure', () => {
  test('should have 6 categories', () => {
    expect(documentCategories).toHaveLength(6);
  });

  test('should have correct category names', () => {
    const categoryNames = documentCategories.map(category => category.name);
    expect(categoryNames).toContain('Core Operational & Process Docs');
    expect(categoryNames).toContain('Governance & Compliance');
    expect(categoryNames).toContain('Strategic & Planning');
    expect(categoryNames).toContain('People & Culture');
    expect(categoryNames).toContain('Knowledge & Technical');
    expect(categoryNames).toContain('Legal & Contracts');
  });

  test('should have document types in each category', () => {
    documentCategories.forEach(category => {
      expect(category.documentTypes).toBeDefined();
      expect(category.documentTypes.length).toBeGreaterThan(0);
    });
  });

  test('should have unique document type IDs', () => {
    const allDocumentTypeIds = documentCategories.flatMap(category => 
      category.documentTypes.map(type => type.id)
    );
    
    const uniqueIds = new Set(allDocumentTypeIds);
    expect(uniqueIds.size).toBe(allDocumentTypeIds.length);
  });
});