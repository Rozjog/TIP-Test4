import { useState } from 'react';
import './App.css';
import FilterButtons from './components/FilterButtons';

const products = [
  { id: 1, name: 'iPhone 15', category: 'Электроника', price: 59000 },
  { id: 2, name: 'MacBook Pro', category: 'Электроника', price: 99000 },
  { id: 3, name: 'Футболка', category: 'Одежда', price: 2500 },
  { id: 4, name: 'Джинсы', category: 'Одежда', price: 1990 },
  { id: 5, name: 'Робот пылесос', category: 'Бытовые товары', price: 9999 },
  { id: 6, name: 'Умный чайник', category: 'Бытовые товары', price: 3499 },
];

const categories = [
  { value: 'all', label: 'Все товары' },
  { value: 'Электроника', label: 'Электроника' },
  { value: 'Одежда', label: 'Одежда' },
  { value: 'Бытовые товары', label: 'Бытовые товары' },
];

function App() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  return (
    <div className="app">
      <h1>Каталог товаров</h1>
      
      <FilterButtons 
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      <div>
        <h3>Найдено товаров: {filteredProducts.length}</h3>
        <div className="product-list">
          {filteredProducts.map(product => (
            <div key={product.id} className="product-card">
              <h4 className="product-name">{product.name} - {product.price}руб.</h4>
              <p className="product-info">
                Категория: {product.category}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;