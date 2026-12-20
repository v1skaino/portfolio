import { describe, expect, it } from 'vitest';
import { camadasContato, camadasHero, gerarOnda } from '../../src/scripts/ondas';

describe('gerarOnda', () => {
  it('fecha o path no rodapé do viewBox', () => {
    const d = gerarOnda(34, 18, 0.4);
    expect(d.startsWith('M0 170 ')).toBe(true);
    expect(d.endsWith('Z')).toBe(true);
    expect(d).toContain('L2880 170 Z');
  });

  it('respeita largura e altura', () => {
    const d = gerarOnda(40, 10, 1, 1200, 80);
    expect(d.startsWith('M0 80 ')).toBe(true);
    expect(d.endsWith('L1200 80 Z')).toBe(true);
  });

  it('é determinística', () => {
    expect(gerarOnda(70, 16, 1.9)).toBe(gerarOnda(70, 16, 1.9));
    expect(gerarOnda(70, 16, 1.9)).not.toBe(gerarOnda(70, 16, 2.0));
  });

  it('bate com o algoritmo do protótipo no primeiro ponto', () => {
    const base = 34, amp = 18, fase = 0.4;
    const y0 = base + Math.sin(fase) * amp + Math.sin(fase * 1.7) * amp * 0.25;
    expect(gerarOnda(base, amp, fase)).toContain(`L0 ${base} L0 ${y0.toFixed(1)}`);
  });

  it('presets do hero e do contato têm 4 camadas', () => {
    expect(camadasHero).toHaveLength(4);
    expect(camadasContato).toHaveLength(4);
  });
});
