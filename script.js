/**
 * Lógica do Simulador Zero Chute - Força de Trabalho Ideal
 * Professor André Locatelli
 */

// Função de formatação para clareza
const formatNumber = (num, decimals = 2) => num.toFixed(decimals).replace('.', ',');

function calcularForcaTrabalho() {
    // 1. Coleta e Conversão para Float
    const volumeTotal = parseFloat(document.getElementById('volumeTotal').value);
    const tempoMedioMinutos = parseFloat(document.getElementById('tempoMedioMinutos').value);
    const horasDia = parseFloat(document.getElementById('horasDia').value);
    const diasUteisMes = parseFloat(document.getElementById('diasUteisMes').value);
    const percentualPerdas = parseFloat(document.getElementById('percentualPerdas').value);

    // 2. Validação Zero Chute
    const resultadoArea = document.getElementById('resultadoArea');
    if (isNaN(volumeTotal) || isNaN(tempoMedioMinutos) || isNaN(horasDia) || isNaN(diasUteisMes) || isNaN(percentualPerdas) ||
        volumeTotal <= 0 || tempoMedioMinutos <= 0 || horasDia <= 0 || diasUteisMes <= 0 || percentualPerdas < 0 || percentualPerdas > 100) {
        alert("🚨 ERRO ZC: Por favor, preencha todos os campos com valores válidos e positivos. O percentual de perdas deve ser entre 0 e 100.");
        resultadoArea.style.display = 'none'; // Oculta a área se houver erro
        return;
    }

    // --- CÁLCULOS CENTRAIS ---

    // 2.1. Demanda Total de Trabalho (Horas)
    const demandaTotalMinutos = volumeTotal * tempoMedioMinutos;
    const demandaTotalHoras = demandaTotalMinutos / 60;

    // 2.2. Capacidade Produtiva por Funcionário (Horas)
    const capacidadeBruta = horasDia * diasUteisMes;
    const fatorProdutividade = 1 - (percentualPerdas / 100);
    const capacidadeProdutiva = capacidadeBruta * fatorProdutividade;

    // 2.3. Força de Trabalho Ideal
    const forcaTrabalhoDecimal = demandaTotalHoras / capacidadeProdutiva;
    
    // REGRA ZC: Sempre arredondar para cima para garantir a cobertura da demanda
    const forcaTrabalhoIdeal = Math.ceil(forcaTrabalhoDecimal);

    // --- EXIBIÇÃO E FORMATAÇÃO DE RESULTADOS (Com Explicações Detalhadas) ---

    const resultadosDiv = document.getElementById('resultados');
    
    let htmlResultados = `
        <div class="metric-box">
            <div>
                <span class="label">1. Demanda Total de Trabalho</span>
                <span class="value">${formatNumber(demandaTotalHoras)} h</span>
            </div>
            <div class="metric-description">
                Este é o **tempo total em horas** que sua empresa precisa, mensalmente, para dar conta do volume de tarefas inserido (Volume x Tempo Médio).
            </div>
        </div>
        <div class="metric-box">
            <div>
                <span class="label">2. Capacidade Produtiva por Funcionário</span>
                <span class="value">${formatNumber(capacidadeProdutiva)} h</span>
            </div>
            <div class="metric-description">
                Representa o **tempo real de trabalho** (horas efetivas) que um único funcionário entrega por mês, já descontando feriados, pausas e perdas (improdutividade).
            </div>
        </div>
        <div class="metric-box final-result">
            <div>
                <span class="label">3. FORÇA DE TRABALHO IDEAL (MÉTODO ZERO CHUTE)</span>
                <span class="value">${forcaTrabalhoIdeal}</span>
            </div>
            <div class="metric-description">
                Este é o número **mínimo** de funcionários que você precisa. O resultado foi **arredondado para cima** (Valor exato: ${formatNumber(forcaTrabalhoDecimal)}) para garantir que a demanda seja 100% atendida, evitando sobrecarga na equipe.
            </div>
        </div>
    `;

    resultadosDiv.innerHTML = htmlResultados;
    resultadoArea.style.display = 'block'; // Torna a área visível
    
    // Rolar para a área de resultado para melhor UX
    resultadoArea.scrollIntoView({ behavior: 'smooth' });
}

/**
 * Função Limpar Dados e Refazer: Zera os campos e oculta os resultados.
 */
function limparDados() {
    // Zera todos os campos de entrada
    document.getElementById('volumeTotal').value = '';
    document.getElementById('tempoMedioMinutos').value = '';
    document.getElementById('horasDia').value = '';
    document.getElementById('diasUteisMes').value = '';
    document.getElementById('percentualPerdas').value = '';
    
    // Oculta a área de resultados
    document.getElementById('resultadoArea').style.display = 'none';

    // Rola para o topo do formulário para iniciar o novo cálculo
    const simulatorBox = document.querySelector('.simulator-box');
    simulatorBox.scrollIntoView({ behavior: 'smooth' });
}


/**
 * Funções auxiliares (gerarTextoResultado, copiarResultado, baixarResultadoTxt)
 */
function gerarTextoResultado() {
    const volumeTotal = parseFloat(document.getElementById('volumeTotal').value);
    const tempoMedioMinutos = parseFloat(document.getElementById('tempoMedioMinutos').value);
    const horasDia = parseFloat(document.getElementById('horasDia').value);
    const diasUteisMes = parseFloat(document.getElementById('diasUteisMes').value);
    const percentualPerdas = parseFloat(document.getElementById('percentualPerdas').value);

    if (isNaN(volumeTotal) || isNaN(tempoMedioMinutos) || isNaN(horasDia) || isNaN(diasUteisMes) || isNaN(percentualPerdas)) {
        return "Dados incompletos. Por favor, preencha todos os campos e clique em CALCULAR.";
    }

    const demandaTotalMinutos = volumeTotal * tempoMedioMinutos;
    const demandaTotalHoras = demandaTotalMinutos / 60;
    const capacidadeBruta = horasDia * diasUteisMes;
    const fatorProdutividade = 1 - (percentualPerdas / 100);
    const capacidadeProdutiva = capacidadeBruta * fatorProdutividade;
    const forcaTrabalhoDecimal = demandaTotalHoras / capacidadeProdutiva;
    const forcaTrabalhoIdeal = Math.ceil(forcaTrabalhoDecimal);
    
    let texto = `--- RELATÓRIO DE FORÇA DE TRABALHO IDEAL (MÉTODO ZERO CHUTE) ---\n\n`;
    texto += `[1] DADOS DE ENTRADA\n`;
    texto += `Volume Total de Tarefas por Mês: ${volumeTotal}\n`;
    texto += `Tempo Médio por Tarefa (Minutos): ${tempoMedioMinutos}\n`;
    texto += `Horas de Trabalho por Dia: ${horasDia}\n`;
    texto += `Dias Úteis por Mês: ${diasUteisMes}\n`;
    texto += `Percentual de Perdas/Pausas (%): ${percentualPerdas}%\n\n`;
    
    texto += `[2] MÉTRICAS DE CÁLCULO\n`;
    texto += `1. Demanda Total de Trabalho (Horas): ${formatNumber(demandaTotalHoras)} h\n`;
    texto += `2. Capacidade Produtiva por Funcionário (Horas): ${formatNumber(capacidadeProdutiva)} h\n\n`;

    texto += `[3] RESULTADO FINAL\n`;
    texto += `FORÇA DE TRABALHO IDEAL: ${forcaTrabalhoIdeal} Funcionário(s)\n`;
    texto += `(Valor exato não arredondado: ${formatNumber(forcaTrabalhoDecimal)})\n\n`;
    texto += `OBSERVAÇÃO ZC: O arredondamento para cima é crucial para cobrir 100% da demanda e evitar a sobrecarga da equipe. Qualquer valor fracionado exige mais uma pessoa.\n\n`;
    texto += `--- FIM DO RELATÓRIO ---\n`;
    
    return texto;
}

function copiarResultado() {
    try {
        const textoResultado = gerarTextoResultado();
        if (textoResultado.includes("Dados incompletos")) {
             alert('Erro ao copiar. Tente calcular o resultado antes de copiar.');
             return;
        }
        navigator.clipboard.writeText(textoResultado).then(() => {
            const btn = document.getElementById('copiarBtn');
            btn.textContent = '✅ Copiado!';
            setTimeout(() => {
                btn.textContent = 'Copiar Resultado';
            }, 2000);
        });
    } catch (e) {
        alert('Erro ao copiar. Tente calcular o resultado antes de copiar.');
    }
}

function baixarResultadoTxt() {
    try {
        const textoResultado = gerarTextoResultado();
        if (textoResultado.includes("Dados incompletos")) {
            alert('Erro ao baixar. Certifique-se de que o cálculo foi realizado.');
            return;
        }
        
        const dataAtual = new Date().toLocaleDateString('pt-BR').replace(/\//g, '-');
        const nomeArquivo = `Relatorio_Forca_Trabalho_ZC_${dataAtual}.txt`;
        
        const blob = new Blob([textoResultado], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = nomeArquivo;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    } catch (e) {
        alert('Erro ao baixar o arquivo. Certifique-se de que o cálculo foi realizado.');
    }
}

document.addEventListener('DOMContentLoaded', () => {
     // Garante que a área de resultados esteja oculta por padrão
    document.getElementById('resultadoArea').style.display = 'none';
});