const nomeTorneio = process.argv[2]
const cidadeTorneio = process.argv[3]
const dataTorneio = process.argv[4]
if (!nomeTorneio || !cidadeTorneio || !dataTorneio) {
    console.log('Por favor, forneça o nome do torneio, a cidade e a data como argumentos.');
    console.log('Tente rodar assim: node Gerenciamentos_Equipes_Torneio.js "Nome do Torneio" "Cidade do Torneio" "Data do Torneio"');
    process.exit(1);
} else {
    console.log (`O ${nomeTorneio} será realizado na cidade de ${cidadeTorneio} no ano ${dataTorneio}.`);
}
const time = ['Binary Masters', 'Bug Hunters', 'Code Warriors', 'Stack Legends', 'Null Squad'];
function exibirEquipes() {
    console.log ('================================');
    for (let i = 0; i < time.length; i++) {
        console.log (`Equipe ${i + 1}: ${time[i]}`);
    }    
}
exibirEquipes();
function pontuacao() {
    let pontoAleatorio = Math.floor(Math.random() * 101);
    return [pontoAleatorio];
}
function pontosEquipes() {
    console.log('================================');
    console.log('Pontuação das Equipes:');
    for (let i = 0; i < time.length; i++) {
        let pontos = pontuacao()[0];
        console.log(`${time[i]}: ${pontos} pontos`);
    }
    console.log('================================');
}
pontosEquipes();
