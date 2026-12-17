export const sites = [
  { id: 'S1', name: 'Atelier Nord' },
  { id: 'S2', name: 'Atelier Sud' },
  { id: 'S3', name: 'Dépôt' },
];

export const interventions = [
  { id: 'I1', siteId: 'S1', title: 'Pompe', status: 'a_affecter' },
  { id: 'I2', siteId: 'S1', title: 'Contrôle', status: 'terminee' },
  { id: 'I3', siteId: 'S2', title: 'Vanne', status: 'affectee' },
];

export const secteurs = [
  { id: 'SEC1', name: 'Électricité', active: true },
  { id: 'SEC2', name: 'Mécanique', active: false },
];

export const sessions = {
  client: { id: 'U1', name: 'Compte client', role: 'client' },
  technicien: { id: 'U2', name: 'Compte technicien', role: 'technicien' },
};
