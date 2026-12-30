/** Liste ce qu'il reste à remplir dans src/data/site.ts avant la mise en ligne. */
import { champsManquants } from '../src/data/site.ts';

if (champsManquants.length > 0) {
  console.error(`À compléter dans src/data/site.ts avant la mise en ligne :\n- ${champsManquants.join('\n- ')}`);
  process.exitCode = 1;
} else {
  console.log('Toutes les informations sont remplies. Le site peut être mis en ligne.');
}
