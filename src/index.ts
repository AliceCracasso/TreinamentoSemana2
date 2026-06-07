
// Passo 2 - Variáveis de ambiente
import dotenv from 'dotenv';
dotenv.config();

console.log('PASSO 2: Variáveis de ambiente:');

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
console.log('\nPASSO 3: Módulo utilitário em TypeScript (ex. 1, 3 e 5):');

    // Ex1 - usuários ativos e adultos
    console.log('Exercício 1:');

    type User = {
    name: string;
    age: number;
    active: boolean;
    };

    const users: User[] = [
    { name: 'Ana', age: 17, active: true },
    { name: 'Bruno', age: 25, active: false },
    { name: 'Carla', age: 22, active: true },
    { name: 'Diego', age: 19, active: true },
    { name: 'Eva', age: 15, active: true },
    ];

    function getActiveAdults(users: User[]): User[] {
    return users
        .filter((user): user is User => user.active && user.age >= 18)
        .sort((a, b) => a.name.localeCompare(b.name));
    }
    console.log('getActiveAdults(users):', getActiveAdults(users));

    // Ex3 - produtos
    console.log('Exercício 3:');

    type Product = {
    name: string;
    price: number;
    };
    const products = [
        { name: 'produto1', price: 10 },
        { name: 'produto2', price: 200 },
        { name: 'produto3', price: 30 },
        { name: 'produto4', price: 400 },
        { name: 'produto5', price: 50 },
        { name: 'produto6', price: 600 },
        { name: 'produto7', price: 70 },
    ];

    function totalPrice(products: Product[]): number {
        return products.reduce((total, product) => total + product.price, 0);
    }
    console.log('Preço total:', totalPrice(products));

    function avgPrice(products: Product[]): number {
        return totalPrice(products) / products.length;
    }
    console.log('Média de preço:', avgPrice(products));

    function mostExpensive(products: Product[]): Product {
        return products.reduce((max, product) => (product.price > max.price ? product : max), products[0]);
    }
    console.log('Produto mais caro:', mostExpensive(products));

    function discProducts(products: Product[]): Product[] {
        return products.map(product => ({ ...product, price: product.price * 0.9 }));
    }
    console.log('Produtos com desconto:', discProducts(products));

    // Ex5 - groupBy
    console.log('Exercício 5:');

    type item = {
        id: number;
        name: string;
        address: {
            city: string;
            country: {
                code: string;
            }
        }
    };

    const items : item[] = [
        { id: 1, name: 'Nome1', address: { city: 'City1', country: { code: '01' } } },
        { id: 2, name: 'Nome2', address: { city: 'City1', country: { code: '02' } } },
        { id: 3, name: 'Nome3', address: { city: 'City1', country: { code: '01' } } },
        { id: 4, name: 'Nome4', address: { city: 'City1', country: { code: '02' } } },
        { id: 5, name: 'Nome5', address: { city: 'City2', country: { code: '03' } } },
        { id: 6, name: 'Nome6', address: { city: 'City2', country: { code: '03' } } },
        { id: 7, name: 'Nome7', address: { city: 'City2', country: { code: '03' } } },
        { id: 8, name: 'Nome8', address: { city: 'City2', country: { code: '04' } } },
    ];



    function groupBy<T>(array: T[], key: string): Record<string, T[]> {
        return array.reduce((result, item) => {
            const keys = key.split('.');
            let value: unknown = item;
            for (const k of keys) {
                if (value === null || typeof value !== 'object') {
                    value = undefined;
                    break;
                }
                value = (value as Record<string, unknown>)[k];
            }
            const groupKey = String(value);
            if (!result[groupKey]) result[groupKey] = [];
            result[groupKey].push(item);
            return result;
        }, {} as Record<string, T[]>);
    }

    console.log('Agrupamento por cidade:', groupBy(items, 'address.city'));
    console.log('Agrupamento por código do país:', groupBy(items, 'address.country.code'));

