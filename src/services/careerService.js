import { storageService } from './storageService';
import { createSeedWorkspace } from '../data/seedData';

const WORKSPACE_KEY = 'workspace';

/**
 * Backend-ready repository layer.
 * Replacing these methods with REST/GraphQL API calls requires zero UI changes.
 */
export const careerService = {
  loadWorkspace() {
    const saved = storageService.get(WORKSPACE_KEY, null);
    if (!saved) {
      const seed = createSeedWorkspace();
      storageService.set(WORKSPACE_KEY, seed);
      return seed;
    }
    return saved;
  },

  saveWorkspace(workspace) {
    return storageService.set(WORKSPACE_KEY, workspace);
  },

  resetToSeed() {
    const seed = createSeedWorkspace();
    storageService.set(WORKSPACE_KEY, seed);
    return seed;
  },

  exportWorkspaceJSON(workspace) {
    const blob = new Blob([JSON.stringify(workspace, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `careernest-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  },

  parseImportedJSON(rawText) {
    const parsed = JSON.parse(rawText);
    if (!parsed || typeof parsed !== 'object') {
      throw new Error('Invalid backup file format.');
    }
    if (!Array.isArray(parsed.applications) || !Array.isArray(parsed.skills)) {
      throw new Error('Backup is missing required CareerNest collections.');
    }
    return parsed;
  },
};
