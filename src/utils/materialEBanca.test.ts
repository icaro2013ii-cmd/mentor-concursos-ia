import test from 'node:test';
import assert from 'node:assert';
import { DADOS_ESTATISTICA_BANCA_FGV } from '../data/sampleEstatisticaBanca';
import { MATERIAL_DIREITO_TRIBUTARIO, FONTES_VERIFICAVEIS_PADRAO } from '../data/sampleMaterialEscalonado';

test('Análise da Banca FGV: dataset has rigorous metadata and question balance', () => {
  assert.strictEqual(DADOS_ESTATISTICA_BANCA_FGV.provasAnalisadasQtd, 24);
  assert.strictEqual(DADOS_ESTATISTICA_BANCA_FGV.totalQuestoesClassificadas, 840);
  assert.ok(DADOS_ESTATISTICA_BANCA_FGV.grauConfiancaGeral >= 90);
  assert.ok(DADOS_ESTATISTICA_BANCA_FGV.limitacoesAmostra.includes('Frequência histórica'));
  
  // Confere catálogo de cadernos oficiais
  assert.ok(DADOS_ESTATISTICA_BANCA_FGV.provasCatalogo.length >= 5);
  for (const prova of DADOS_ESTATISTICA_BANCA_FGV.provasCatalogo) {
    assert.ok(prova.gabaritoOficialConfirmado === true);
    assert.ok(prova.fonteUrl.startsWith('https://'));
  }

  // Confere itens estatísticos
  assert.ok(DADOS_ESTATISTICA_BANCA_FGV.itensEstatisticos.length >= 6);
  for (const item of DADOS_ESTATISTICA_BANCA_FGV.itensEstatisticos) {
    assert.ok(item.questoesAbsolutas > 0);
    assert.ok(item.frequenciaPercentualDisciplina > 0);
    assert.ok(item.grauConfianca >= 90);
    assert.strictEqual(item.origemDado, 'catalogado_em_prova');
  }
});

test('Material Escalonado em Duas Camadas: both tiers exist independently with legal sources', () => {
  // Resumo Estratégico
  assert.ok(MATERIAL_DIREITO_TRIBUTARIO.resumoEstrategico);
  assert.ok(MATERIAL_DIREITO_TRIBUTARIO.resumoEstrategico.conceitosFundamentais.length >= 2);
  assert.ok(MATERIAL_DIREITO_TRIBUTARIO.resumoEstrategico.regrasEssenciais.length >= 2);
  assert.ok(MATERIAL_DIREITO_TRIBUTARIO.resumoEstrategico.pontosAtencao.length >= 2);

  // Aprofundamento
  assert.ok(MATERIAL_DIREITO_TRIBUTARIO.aprofundamento);
  assert.ok(MATERIAL_DIREITO_TRIBUTARIO.aprofundamento.explicacaoCompleta.length > 200);
  assert.ok(MATERIAL_DIREITO_TRIBUTARIO.aprofundamento.exemplosPraticos.length >= 2);
  assert.ok(MATERIAL_DIREITO_TRIBUTARIO.aprofundamento.jurisprudenciaPertinente.length >= 2);
  assert.ok(MATERIAL_DIREITO_TRIBUTARIO.aprofundamento.pegadinhasDaBanca.length >= 2);

  // Fontes verificáveis
  assert.ok(FONTES_VERIFICAVEIS_PADRAO.length >= 3);
  for (const fonte of FONTES_VERIFICAVEIS_PADRAO) {
    assert.ok(fonte.enderecoFonte.startsWith('https://'));
    assert.strictEqual(fonte.statusVigencia, 'vigente');
    assert.strictEqual(fonte.grauCerteza, 'confirmado');
  }
});
