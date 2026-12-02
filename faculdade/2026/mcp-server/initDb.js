
import sequelize from "./db.js";
import Product from "./models/product.model.js";

export async function iniciarBanco() {
  await sequelize.sync(); // cria a tabela se não existir

  if ((await Product.count()) === 0) {
    await Product.bulkCreate([
      { name: 'Teclado Mecânico', price: 299.9, stock: 15, category: 'periféricos' },
      { name: 'Mouse Gamer',      price: 149.9, stock: 30, category: 'periféricos' },
      { name: 'Monitor 24"',      price: 899.0, stock: 8,  category: 'monitores' },
      { name: 'Headset USB',      price: 199.5, stock: 0,  category: 'áudio' },
    ]);
  }
}