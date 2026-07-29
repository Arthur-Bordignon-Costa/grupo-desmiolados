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

function Pontuacao(){
    pontosEquipes[i] = Math.floor(Math.random() * MAX_PONTOS) + 1;
    console.log(`A equipe ${equipes[i]} possui ${pontosEquipes[i]} `);
}

console.log ('================================');
console.log (`Equipe: ${time[0]}`);
console.log (`Equipe: ${time[1]}`);
console.log (`Equipe: ${time[2]}`);
console.log (`Equipe: ${time[3]}`);
console.log (`Equipe: ${time[4]}`);
console.log (`================================`);