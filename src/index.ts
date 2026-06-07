
// Passo 2 - Variáveis de ambiente
import dotenv from 'dotenv';
dotenv.config();

const variaveis = ['VARIAVEL_1', 'VARIAVEL_2', 'VARIAVEL_3'];

variaveis.forEach((varName) => {
  if (!process.env[varName]) {
    throw new Error(`Variável ausente: ${varName}.`);
  }
});

console.log(`Variável 1: ${process.env.VARIAVEL_1}`);
console.log(`Variável 2: ${process.env.VARIAVEL_2}`);
console.log(`Variável 3: ${process.env.VARIAVEL_3}`);
// Fim do Passo 2

