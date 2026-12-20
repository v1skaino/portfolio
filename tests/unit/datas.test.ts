import { describe, expect, it } from 'vitest';
import { formatarDuracao, formatarMes, idade, mesesEntre } from '../../src/lib/datas';

describe('mesesEntre (contagem estilo LinkedIn)', () => {
  it('conta mês inicial e final', () => {
    expect(mesesEntre('2022-01', '2026-02')).toBe(50);
    expect(mesesEntre('2023-07', '2026-02')).toBe(32);
    expect(mesesEntre('2022-11', '2023-07')).toBe(9);
    expect(mesesEntre('2022-01', '2022-11')).toBe(11);
  });
  it('sem fim usa o mês de hoje', () => {
    expect(mesesEntre('2026-03', undefined, new Date(2026, 11, 20))).toBe(10);
    expect(mesesEntre('2022-01', undefined, new Date(2026, 11, 20))).toBe(60);
  });
});

describe('formatarDuracao', () => {
  it('pt', () => {
    expect(formatarDuracao(50, 'pt')).toBe('4 anos e 2 meses');
    expect(formatarDuracao(10, 'pt')).toBe('10 meses');
    expect(formatarDuracao(60, 'pt')).toBe('5 anos');
    expect(formatarDuracao(13, 'pt')).toBe('1 ano e 1 mês');
  });
  it('en', () => {
    expect(formatarDuracao(50, 'en')).toBe('4 years and 2 months');
    expect(formatarDuracao(1, 'en')).toBe('1 month');
  });
  it('es', () => {
    expect(formatarDuracao(50, 'es')).toBe('4 años y 2 meses');
    expect(formatarDuracao(12, 'es')).toBe('1 año');
  });
});

describe('idade', () => {
  it('considera se já fez aniversário no ano', () => {
    expect(idade('2001-10-09', new Date(2026, 11, 20))).toBe(25);
    expect(idade('2001-10-09', new Date(2026, 9, 8))).toBe(24);
    expect(idade('2001-10-09', new Date(2026, 9, 9))).toBe(25);
  });
});

describe('formatarMes', () => {
  it('formata mês curto e ano', () => {
    expect(formatarMes('2026-03', 'pt')).toBe('mar. 2026');
    expect(formatarMes('2026-03', 'en')).toBe('Mar 2026');
  });
});
