import { useEffect } from 'react';
import { replaceSchema } from '../utils/schemas';

/**
 * Hook to inject and manage JSON-LD schema for a page or component
 * @param {Object} schema - JSON-LD schema object
 * @param {string} id - Unique ID for the schema script element
 */
export const useSchema = (schema, id) => {
  useEffect(() => {
    if (!id || !schema) return undefined;

    replaceSchema(schema, id);

    // Cleanup: remove schema on unmount
    return () => {
      const script = document.getElementById(id);
      if (script) script.remove();
    };
  }, [schema, id]);
};

export default useSchema;
