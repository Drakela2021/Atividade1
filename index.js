import express from 'express';

const host = '0.0.0.0';
const porta = 3000;

const server = express();

server.get('/', (req, res) => {

    if (Object.keys(req.query).length === 0) {
        return res.send(`
            <h1>Calculadora de Reajuste Salarial</h1>
            <p>Informe os dados na URL:</p>
            <p>
            ?idade=30&sexo=M&salario_base=2000&anoContratacao=2015&matricula=123
            </p>
            <ul>
                <li>Idade (maior que 16)</li>
                <li>Sexo (M ou F)</li>
                <li>Salário base (número real)</li>
                <li>Ano de contratação (maior que 1960)</li>
                <li>Matrícula (inteiro maior que 0)</li>
            </ul>
        `);
    }

    const idade = parseInt(req.query.idade);
    const sexo = req.query.sexo;
    const salarioBase = parseFloat(req.query.salario_base);
    const anoContratacao = parseInt(req.query.anoContratacao);
    const matricula = parseInt(req.query.matricula);

    if (
        isNaN(idade) || idade <= 16 ||
        isNaN(salarioBase) ||
        isNaN(anoContratacao) || anoContratacao <= 1960 ||
        isNaN(matricula) || matricula <= 0 ||
        (sexo !== 'M' && sexo !== 'F')
    ) {
        return res.send(`
            <h2 style="color:red;">Dados inválidos! Não foi possível calcular.</h2>
        `);
    }

    const anoAtual = new Date().getFullYear();
    const tempoEmpresa = anoAtual - anoContratacao;

    let percentual = 0;
    let valorExtra = 0;

    if (idade >= 18 && idade <= 39) {
        if (sexo === 'M') {
            percentual = 0.10;
            valorExtra = tempoEmpresa <= 10 ? -10 : 17;
        } else {
            percentual = 0.08;
            valorExtra = tempoEmpresa <= 10 ? -11 : 16;
        }
    }
    else if (idade >= 40 && idade <= 69) {
        if (sexo === 'M') {
            percentual = 0.08;
            valorExtra = tempoEmpresa <= 10 ? -5 : 15;
        } else {
            percentual = 0.10;
            valorExtra = tempoEmpresa <= 10 ? -7 : 14;
        }
    }
    else if (idade >= 70 && idade <= 99) {
        if (sexo === 'M') {
            percentual = 0.15;
            valorExtra = tempoEmpresa <= 10 ? -15 : 13;
        } else {
            percentual = 0.17;
            valorExtra = tempoEmpresa <= 10 ? -17 : 12;
        }
    }

    const novoSalario = salarioBase + (salarioBase * percentual) + valorExtra;

    res.send(`
        <h1>Resultado do Reajuste</h1>
        <p><strong>Matrícula:</strong> ${matricula}</p>
        <p><strong>Idade:</strong> ${idade}</p>
        <p><strong>Sexo:</strong> ${sexo}</p>
        <p><strong>Salário Base:</strong> R$ ${salarioBase.toFixed(2)}</p>
        <p><strong>Tempo na empresa:</strong> ${tempoEmpresa} anos</p>
        <hr>
        <h2 style="color:green;">
            Novo Salário: R$ ${novoSalario.toFixed(2)}
        </h2>
    `);
});

server.listen(porta, host, () => {
    console.log(`Servidor escutando em http://${host}:${porta}`);
});
