import { describe, expect, it } from 'vitest';
import { idiomaPreferido } from '../../src/lib/idioma';

describe('idiomaPreferido', () => {
  it('usa o primeiro idioma suportado do navegador', () => {
    expect(idiomaPreferido(['en-US', 'pt-BR'], null)).toBe('en');
    expect(idiomaPreferido(['es-AR'], null)).toBe('es');
    expect(idiomaPreferido(['pt-BR', 'en'], null)).toBe('pt');
  });
  it('cai em pt quando não reconhece', () => {
    expect(idiomaPreferido(['fr-FR'], null)).toBe('pt');
    expect(idiomaPreferido([], null)).toBe('pt');
  });
  it('escolha salva sempre vence', () => {
    expect(idiomaPreferido(['en-US'], 'pt')).toBe('pt');
    expect(idiomaPreferido(['pt-BR'], 'es')).toBe('es');
  });
  it('ignora valor salvo inválido', () => {
    expect(idiomaPreferido(['en'], 'xx')).toBe('en');
  });
});
