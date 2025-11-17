
import React from 'react';
import { Link } from 'react-router-dom';
import { CARS } from '../constants';

const HomePage: React.FC = () => {
    const bestSellers = CARS.slice(0, 3);
    const featuredCar = CARS.find(car => car.id === 'audi-r8');

    return (
        <div className="animate-fadeIn">
            <section className="relative h-[60vh] flex items-center justify-center text-center text-white bg-cover bg-center" style={{backgroundImage: "url('https://picsum.photos/seed/hero/1920/1080')"}}>
                <div className="absolute inset-0 bg-black bg-opacity-60"></div>
                <div className="relative z-10 p-6">
                    <h1 className="text-5xl md:text-7xl font-extrabold mb-4 tracking-tight">Welcome to Mahatma Agency</h1>
                    <p className="text-xl md:text-2xl font-light mb-8 max-w-3xl mx-auto">Your one-stop dealership for high-quality cars at an affordable price.</p>
                    <Link to="/shop">
                        <button className="bg-amber-400 hover:bg-amber-500 text-black font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105 duration-300">
                            Get Started
                        </button>
                    </Link>
                </div>
            </section>

            {featuredCar && (
                <section className="py-16 bg-gray-900">
                    <div className="container mx-auto px-6">
                        <h2 className="text-4xl font-bold mb-12 text-center">Car of the Month</h2>
                        <div className="flex flex-col md:flex-row items-center bg-black rounded-lg shadow-xl overflow-hidden">
                            <div className="md:w-1/2">
                               <img src={featuredCar.images[0]} alt={featuredCar.name} className="w-full h-96 object-cover" />
                            </div>
                            <div className="md:w-1/2 p-8 text-center md:text-left">
                                <h3 className="text-3xl font-bold mb-3">{featuredCar.name}</h3>
                                <p className="text-lg text-gray-400 mb-4">{featuredCar.tagline}</p>
                                <p className="text-2xl text-amber-400 font-semibold mb-6">{featuredCar.price}</p>
                                <Link to={`/car/${featuredCar.id}`}>
                                    <button className="bg-amber-400 hover:bg-amber-500 text-black font-bold py-3 px-6 rounded-lg transition-transform transform hover:scale-105 duration-300">
                                        Discover the R8
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            <section className="py-16 bg-black">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-4xl font-bold mb-12">Our Best Sellers</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {bestSellers.map((car) => (
                            <div key={car.id} className="bg-gray-900 rounded-lg shadow-lg overflow-hidden group transform hover:-translate-y-2 transition-transform duration-300">
                                <img src={car.images[0]} alt={car.name} className="w-full h-56 object-cover group-hover:opacity-80 transition-opacity duration-300" />
                                <div className="p-6">
                                    <h3 className="text-2xl font-semibold mb-2">{car.name}</h3>
                                    <p className="text-amber-400 font-bold text-xl mb-4">{car.price}</p>
                                    <Link to={`/car/${car.id}`}>
                                        <button className="w-full bg-gray-700 hover:bg-amber-400 hover:text-black text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-300">
                                            View Details
                                        </button>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;