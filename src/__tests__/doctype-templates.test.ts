import { documentCategories } from '../lib/doctype-structure';

describe('Document Templates', () => {
  test('should have templates for all document types', () => {
    const allDocumentTypes = documentCategories.flatMap(category => category.documentTypes);
    
    allDocumentTypes.forEach(docType => {
      expect(docType.template).toBeDefined();
      expect(typeof docType.template).toBe('string');
      expect(docType.template.length).toBeGreaterThan(0);
    });
  });

  test('should have sections for all document types', () => {
    const allDocumentTypes = documentCategories.flatMap(category => category.documentTypes);
    
    allDocumentTypes.forEach(docType => {
      expect(docType.sections).toBeDefined();
      expect(Array.isArray(docType.sections)).toBe(true);
      expect(docType.sections.length).toBeGreaterThan(0);
    });
  });

  test('should have unique template names', () => {
    const allTemplates = documentCategories.flatMap(category => 
      category.documentTypes.map(type => type.template)
    );
    
    const uniqueTemplates = new Set(allTemplates);
    expect(uniqueTemplates.size).toBe(allTemplates.length);
  });
});