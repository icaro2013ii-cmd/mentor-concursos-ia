import test from 'node:test';
import assert from 'node:assert/strict';
import { 
  calculateEditalDetailedMetrics, 
  calculateItemPrioritizationScore, 
  buildSmartDailyGoal 
} from './prioritizationEngine';
import { AssuntoItem, Disciplina } from '../types';

test('calculateEditalDetailedMetrics computes all 4 stages correctly', () => {
  const items: AssuntoItem[] = [
    {
      id: 'i1',
      disciplinaId: 'd1',
      nivel: 'assunto',
      titulo: 'Controle de Constitucionalidade',
      status: 'concluido',
      prioridade: 'alta',
      questoesFeitas: 20,
      questoesAcertos: 18, // 90% >= 80% e >= 10 questões => Dominado!
      referencias: []
    },
    {
      id: 'i2',
      disciplinaId: 'd1',
      nivel: 'assunto',
      titulo: 'Remédios Constitucionais',
      status: 'em_revisao', // Estudado & Revisado
      prioridade: 'alta',
      questoesFeitas: 5,
      questoesAcertos: 4,
      referencias: []
    },
    {
      id: 'i3',
      disciplinaId: 'd1',
      nivel: 'assunto',
      titulo: 'Organização dos Poderes',
      status: 'em_andamento', // Estudado
      prioridade: 'media',
      questoesFeitas: 0,
      questoesAcertos: 0,
      referencias: []
    },
    {
      id: 'i4',
      disciplinaId: 'd1',
      nivel: 'assunto',
      titulo: 'Defesa do Estado',
      status: 'nao_iniciado', // Somente Mapeado
      prioridade: 'baixa',
      questoesFeitas: 0,
      questoesAcertos: 0,
      referencias: []
    }
  ];

  const metrics = calculateEditalDetailedMetrics(items);
  assert.equal(metrics.totalMapeado, 4);
  assert.equal(metrics.totalEstudado, 3);
  assert.equal(metrics.totalRevisado, 2);
  assert.equal(metrics.totalDominado, 1);

  assert.equal(metrics.percentMapeado, 100);
  assert.equal(metrics.percentEstudado, 75);
  assert.equal(metrics.percentRevisado, 50);
  assert.equal(metrics.percentDominado, 25);
  assert.ok(metrics.criteriosDominio.includes('80%'));
});

test('calculateItemPrioritizationScore generates explainable normalized score', () => {
  const item: AssuntoItem = {
    id: 'i1',
    disciplinaId: 'd1',
    nivel: 'assunto',
    titulo: 'Direito Tributário - Crédito',
    status: 'nao_iniciado',
    prioridade: 'alta',
    frequenciaBancaObservada: 85,
    questoesFeitas: 0,
    questoesAcertos: 0,
    referencias: ['CTN Art. 139']
  };

  const disc: Disciplina = {
    id: 'd1',
    nome: 'Direito Tributário',
    peso: 3
  };

  const score = calculateItemPrioritizationScore(item, disc, 35);
  assert.ok(score.scoreTotal > 50 && score.scoreTotal <= 100);
  assert.ok(score.fatores.pesoEdital >= 90);
  assert.ok(score.fatores.frequenciaBanca >= 80);
  assert.ok(score.justificativaExplicavel.includes('peso'));
});

test('buildSmartDailyGoal builds the 7 required steps', () => {
  const item: AssuntoItem = {
    id: 'i-trib',
    disciplinaId: 'd-trib',
    nivel: 'assunto',
    titulo: 'Crédito Tributário — Lançamento e Extinção',
    status: 'nao_iniciado',
    prioridade: 'alta',
    questoesFeitas: 0,
    questoesAcertos: 0,
    referencias: ['CTN Art. 142 a 156', 'CF/88 Art. 146']
  };

  const disc: Disciplina = {
    id: 'd-trib',
    nome: 'Direito Tributário',
    peso: 3
  };

  const meta = buildSmartDailyGoal(item, disc, 180);
  assert.equal(meta.passos.length, 7);
  assert.equal(meta.passos[0].tipo, 'teoria');
  assert.equal(meta.passos[1].tipo, 'legislacao');
  assert.equal(meta.passos[2].tipo, 'material');
  assert.equal(meta.passos[3].tipo, 'fixacao');
  assert.equal(meta.passos[4].tipo, 'correcao');
  assert.equal(meta.passos[5].tipo, 'revisao');
  assert.equal(meta.passos[6].tipo, 'encerramento');
  assert.ok(meta.duracaoTotalMinutos >= 150);
});
