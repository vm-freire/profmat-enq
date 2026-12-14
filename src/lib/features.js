// A versão com Claude existe apenas quando a pasta src/claude está presente.
// A versão pública (para os colegas) é gerada sem essa pasta — então nada do Claude aparece.
const mods = import.meta.glob('../claude/index.jsx', { eager: true });
export const CLAUDE = Object.values(mods)[0] || null;
export const HAS_CLAUDE = !!CLAUDE;
