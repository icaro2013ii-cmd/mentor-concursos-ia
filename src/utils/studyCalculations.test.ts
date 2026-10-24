import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateDaysRemaining,
  calculateEditalProgress,
  calculateDailyStudyMinutes,
  calculatePendingReviewsCount,
  calculateDisciplinePerformance,
  generateStudyActivities,
  formatMinutes
} from './studyCalculations';
import { AssuntoItem, Disciplina, SessaoEstudo } from '../types';

test('calculateDaysRemaining handles dates correctly', () => {
  // Empty or invalid inputs
  assert.equal(calculateDaysRemaining(undefined), null);
  assert.equal(calculateDaysRemaining(''), null);
  assert.equal(calculateDaysRemaining('invalid-date'), null);

  // Future date calculation
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 10);
  const tomorrowStr = tomorrow.toISOString().split('T')[0];
  const days = calculateDaysRemaining(tomorrowStr);
  assert.ok(days !== null && days >= 9 && days <= 11);
});

test('calculateEditalProgress handles empty and non-empty items', () => {
  // Empty list
  const emptyRes = calculateEditalProgress([]);
  assert.equal(emptyRes.total, 0);
  assert.equal(emptyRes.percentual, 0);

  // Sample items
  const items: AssuntoItem[] = [
    {
      id: '1',
      disciplinaId: 'd1',
      nivel: 'assunto',
      titulo: 'Atos Administrativos',
      status: 'concluido',
      prioridade: 'alta',
      questoesFeitas: 20,
      questoesAcertos: 18,
      referencias: ['Art. 2º da Lei 4.717/65']
    },
    {
      id: '2',
      disciplinaId: 'd1',
      nivel: 'assunto',
      titulo: 'Poderes Administrativos',
      status: 'nao_iniciado',
      prioridade: 'media',
      questoesFeitas: 0,
      questoesAcertos: 0,
      referencias: []
    },
    {
      id: '3',
      disciplinaId: 'd1',
      nivel: 'assunto',
      titulo: 'Licitações 14.133',
      status: 'em_revisao',
      prioridade: 'alta',
      questoesFeitas: 10,
      questoesAcertos: 8,
      referencias: []
    }
  ];

  const res = calculateEditalProgress(items);
  assert.equal(res.total, 3);
  assert.equal(res.concluidos, 1);
  assert.equal(res.naoIniciados, 1);
  assert.equal(res.emRevisao, 1);
  // (1.0 + 0.8 + 0.0) / 3 = 1.8 / 3 = 60%
  assert.equal(res.percentual, 60);
});

test('calculateDailyStudyMinutes sums today sessions', () => {
  const sessoes: SessaoEstudo[] = [
    {
      id: 's1',
      disciplinaId: 'd1',
      disciplinaNome: 'Direito Administrativo',
      data: '2026-10-24',
      duracaoMinutos: 60,
      questoesFeitas: 15,
      questoesAcertos: 12,
      tipo: 'teoria'
    },
    {
      id: 's2',
      disciplinaId: 'd2',
      disciplinaNome: 'Língua Portuguesa',
      data: '2026-10-24',
      duracaoMinutos: 45,
      questoesFeitas: 20,
      questoesAcertos: 18,
      tipo: 'questoes'
    },
    {
      id: 's3',
      disciplinaId: 'd1',
      disciplinaNome: 'Direito Administrativo',
      data: '2026-10-23', // Ontem
      duracaoMinutos: 90,
      questoesFeitas: 30,
      questoesAcertos: 25,
      tipo: 'revisao'
    }
  ];

  const minutosHoje = calculateDailyStudyMinutes(sessoes, '2026-10-24');
  assert.equal(minutosHoje, 105);
});

test('calculatePendingReviewsCount identifies items due for review', () => {
  const pastDate = new Date();
  pastDate.setDate(pastDate.getDate() - 2);

  const futureDate = new Date();
  futureDate.setDate(futureDate.getDate() + 5);

  const items: AssuntoItem[] = [
    {
      id: '1',
      disciplinaId: 'd1',
      nivel: 'assunto',
      titulo: 'Controle de Constitucionalidade',
      status: 'em_revisao',
      prioridade: 'alta',
      proximaRevisao: pastDate.toISOString(),
      questoesFeitas: 10,
      questoesAcertos: 9,
      referencias: []
    },
    {
      id: '2',
      disciplinaId: 'd1',
      nivel: 'assunto',
      titulo: 'Direitos Fundamentais',
      status: 'concluido',
      prioridade: 'media',
      proximaRevisao: futureDate.toISOString(),
      questoesFeitas: 10,
      questoesAcertos: 8,
      referencias: []
    }
  ];

  const pendentes = calculatePendingReviewsCount(items);
  assert.equal(pendentes, 1);
});

test('calculateDisciplinePerformance computes accurate metrics without fabrication', () => {
  const disciplinas: Disciplina[] = [
    { id: 'd1', nome: 'Direito Constitucional', peso: 2 },
    { id: 'd2', nome: 'Raciocínio Lógico', peso: 1 }
  ];

  const items: AssuntoItem[] = [
    {
      id: '1',
      disciplinaId: 'd1',
      nivel: 'assunto',
      titulo: 'Art. 5º',
      status: 'concluido',
      prioridade: 'alta',
      questoesFeitas: 40,
      questoesAcertos: 32,
      referencias: []
    }
  ];

  const sessoes: SessaoEstudo[] = [
    {
      id: 's1',
      disciplinaId: 'd1',
      disciplinaNome: 'Direito Constitucional',
      data: '2026-10-24',
      duracaoMinutos: 60,
      questoesFeitas: 10,
      questoesAcertos: 8,
      tipo: 'questoes'
    }
  ];

  const stats = calculateDisciplinePerformance(disciplinas, items, sessoes);
  assert.equal(stats.length, 2);

  // d1: 40 + 10 = 50 questoes, 32 + 8 = 40 acertos => 80% taxa de acerto
  assert.equal(stats[0].totalQuestoes, 50);
  assert.equal(stats[0].totalAcertos, 40);
  assert.equal(stats[0].taxaAcerto, 80);
  assert.equal(stats[0].tempoEstudadoMinutos, 60);

  // d2: 0 questoes => null (não inventar métricas)
  assert.equal(stats[1].totalQuestoes, 0);
  assert.equal(stats[1].taxaAcerto, null);
});

test('formatMinutes formats correctly', () => {
  assert.equal(formatMinutes(0), '0 min');
  assert.equal(formatMinutes(45), '45 min');
  assert.equal(formatMinutes(60), '1h');
  assert.equal(formatMinutes(150), '2h 30m');
});
