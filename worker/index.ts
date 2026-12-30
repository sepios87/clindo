import { type Environnement, envoyerDemande } from './rappel';

interface Contexte extends Environnement {
  readonly ASSETS: { fetch: (requete: Request) => Promise<Response> };
}

const travailleur = {
  async fetch(requete: Request, env: Contexte): Promise<Response> {
    const { pathname } = new URL(requete.url);
    return pathname === '/api/rappel' || pathname === '/api/rappel/'
      ? envoyerDemande(requete, env)
      : env.ASSETS.fetch(requete);
  },
};

export default travailleur;
