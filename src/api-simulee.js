import { interventions, secteurs, sites } from './donnees.js';

const rows = interventions.map(row => ({ ...row }));
const savedSites = sites.map(site => ({ ...site }));
const siteDelays = { S1: 750, S2: 120, S3: 180 };
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

async function simulate(options = {}, defaultDelay = 250) {
  await wait(options.delayMs ?? defaultDelay);
  if (options.failure === 'network') throw new TypeError('Connexion interrompue');
  if (options.failure === 'forbidden') throw new ApiError(403, 'Accès refusé');
}

export async function listInterventions(siteId, options = {}) {
  await simulate(options, siteDelays[siteId]);
  return rows.filter(row => row.siteId === siteId).map(row => ({ ...row }));
}

// Simule le contrat de Fetch pour travailler le contrôle de response.ok.
export async function requestInterventions(siteId, options = {}) {
  try {
    return Response.json(await listInterventions(siteId, options));
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return Response.json({ message: error.message }, { status: error.status });
  }
}

export async function updateTitle(id, title, options = {}) {
  await simulate(options);
  if (typeof title !== 'string' || !title.trim()) {
    throw new ApiError(400, 'Titre obligatoire');
  }
  const row = rows.find(row => row.id === id);
  if (!row) throw new ApiError(404, 'Intervention introuvable');
  row.title = title.trim();
  return { ...row };
}

export async function createSite({ name, sectorId }, options = {}) {
  await simulate(options);
  const sector = secteurs.find(sector => sector.id === sectorId && sector.active);
  if (typeof name !== 'string' || !name.trim() || !sector) {
    throw new ApiError(400, 'Nom et secteur actif obligatoires');
  }
  const site = { id: 'S' + (savedSites.length + 1), name: name.trim(), sectorId };
  savedSites.push(site);
  return { ...site };
}
