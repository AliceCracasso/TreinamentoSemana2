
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

// Passo 3 - Módulo utilitário em TypeScript (1,3,5)

    // Ex1 - usuários ativos e adultos

    interface User {
    name: string;
    age: number;
    active: boolean;
    }

    const users: User[] = [
    { name: 'Ana', age: 17, active: true },
    { name: 'Bruno', age: 25, active: false },
    { name: 'Carla', age: 22, active: true },
    { name: 'Diego', age: 19, active: true },
    { name: 'Eva', age: 15, active: true },
    ];

    export function getActiveAdults(users: User[]): User[] {
    return users
        .filter((user): user is User => user.active && user.age >= 18)
        .sort((a, b) => a.name.localeCompare(b.name));
    }
    console.log(getActiveAdults(users));

    // Ex3 - reduce na prática

    interface Product {
    name: string;
    price: number;
    }
    const products = [
        { name: 'produto1', price: 10 },
        { name: 'produto2', price: 200 },
        { name: 'produto3', price: 30 },
        { name: 'produto4', price: 400 },
        { name: 'produto5', price: 50 },
        { name: 'produto6', price: 600 },
        { name: 'produto7', price: 70 },
    ];

    export function totalPrice(products: Product[]): number {
        return products.reduce((total, product) => total + product.price, 0);
    }
    console.log('Preço total:', totalPrice(products));

    export function avgPrice(products: Product[]): number {
        return totalPrice(products) / products.length;
    }
    console.log('Média de preço:', avgPrice(products));

    export function mostExpensive(products: Product[]): Product {
        return products.reduce((max, product) => (product.price > max.price ? product : max), products[0]);
    }
    console.log('Produto mais caro:', mostExpensive(products));

    export function discProducts(products: Product[]): Product[] {
        return products.map(product => ({ ...product, price: product.price * 0.9 }));
    }
    console.log('Produtos com desconto:', discProducts(products));