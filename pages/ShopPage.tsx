
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { CARS } from '../constants';

const ShopPage: React.FC = () => {
    const [sortOrder, setSortOrder] = useState('default');
    const [brandFilter, setBrandFilter] = useState('all');

    const uniqueBrands = useMemo(() => ['all', ...Array.from(new Set(CARS.map(car => car.brand)))], []);

    const filteredAndSortedCars = useMemo(() => {
        let filteredCars = CARS;

        if (brandFilter !== 'all') {
            filteredCars = filteredCars.filter(car => car.brand === brandFilter);
        }

        const sortedCars = [...filteredCars];

        if (sortOrder === 'price-asc') {
            sortedCars.sort((a, b) => a.priceValue - b.priceValue);
        } else if (sortOrder === 'price-desc') {
            sortedCars.sort((a, b) => b.priceValue - a.priceValue);
        }
        
        return sortedCars;

    }, [brandFilter, sortOrder]);

    const selectStyles = "bg-gray-800 border border-gray-700 text-white text-sm rounded-lg focus:ring-amber-500 focus:border-amber-500 block w-full p-2.5";

    return (
        <div className="container mx-auto px-6 py-12 animate-fadeIn">
            <h1 className="text-4xl font-extrabold text-center mb-6">Our Collection</h1>
            
            <div className="flex flex-col md:flex-row justify-center items-center gap-4 mb-12">
                <div className="w-full md:w-auto">
                    <label htmlFor="brand-filter" className="block mb-2 text-sm font-medium text-gray-300">Filter by Brand:</label>
                    <select id="brand-filter" value={brandFilter} onChange={(e) => setBrandFilter(e.target.value)} className={selectStyles}>
                        {uniqueBrands.map(brand => (
                            <option key={brand} value={brand}>{brand === 'all' ? 'All Brands' : brand}</option>
                        ))}
                    </select>
                </div>
                <div className="w-full md:w-auto">
                    <label htmlFor="sort-order" className="block mb-2 text-sm font-medium text-gray-300">Sort by:</label>
                    <select id="sort-order" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} className={selectStyles}>
                        <option value="default">Default</option>
                        <option value="price-asc">Price: Low to High</option>
                        <option value="price-desc">Price: High to Low</option>
                    </select>
                </div>
            </div>

            <div className="space-y-12">
                {filteredAndSortedCars.map((car, index) => (
                    <div key={car.id} className={`flex flex-col md:flex-row items-center bg-gray-900 rounded-lg shadow-xl overflow-hidden ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                        <div className="md:w-1/2">
                            <img src={car.images[0]} alt={car.name} className="w-full h-80 object-cover" />
                        </div>
                        <div className="md:w-1/2 p-8">
                            <h2 className="text-3xl font-bold mb-3">{car.name}</h2>
                            <p className="text-2xl text-amber-400 font-semibold mb-4">{car.price}</p>
                            <p className="text-gray-300 mb-6 line-clamp-3">{car.overview}</p>
                            <Link to={`/car/${car.id}`}>
                                <button className="bg-amber-400 hover:bg-amber-500 text-black font-bold py-3 px-6 rounded-lg transition-transform transform hover:scale-105 duration-300">
                                    Shop Now
                                </button>
                            </Link>
                        </div>
                    </div>
                ))}
                 {filteredAndSortedCars.length === 0 && (
                    <div className="text-center py-16">
                        <p className="text-2xl text-gray-400">No cars match the current filters.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ShopPage;