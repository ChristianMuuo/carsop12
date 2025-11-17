
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { CARS } from '../constants';
import ImageSlider from '../components/ImageSlider';

const CarDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const car = CARS.find(c => c.id === id);

    if (!car) {
        return (
            <div className="text-center py-20">
                <h1 className="text-4xl font-bold">Car Not Found</h1>
                <Link to="/shop" className="text-amber-400 hover:underline mt-4 inline-block">Back to Shop</Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-6 py-12 animate-fadeIn">
            <h1 className="text-5xl font-extrabold text-center mb-4">{car.name}</h1>
            <p className="text-xl text-center text-gray-400 mb-8">{car.tagline}</p>

            <ImageSlider images={car.images} />

            <div className="text-center my-8">
                <p className="text-4xl font-bold text-amber-400">{car.price}</p>
                <Link to={`/payment/${car.id}`}>
                    <button className="mt-4 bg-amber-400 hover:bg-amber-500 text-black font-bold py-4 px-10 rounded-full text-lg transition-transform transform hover:scale-105 duration-300">
                        Buy Now
                    </button>
                </Link>
            </div>

            <div className="max-w-4xl mx-auto space-y-8">
                <div className="bg-gray-900 p-8 rounded-lg shadow-lg">
                    <h2 className="text-3xl font-bold mb-4">Overview</h2>
                    <p className="text-gray-300 leading-relaxed">{car.overview}</p>
                </div>
                <div className="bg-gray-900 p-8 rounded-lg shadow-lg">
                    <h2 className="text-3xl font-bold mb-4">Performance</h2>
                    <p className="text-gray-300 leading-relaxed">{car.performance}</p>
                </div>
                {car.features && (
                    <div className="bg-gray-900 p-8 rounded-lg shadow-lg">
                        <h2 className="text-3xl font-bold mb-4">Features</h2>
                        <ul className="list-disc list-inside text-gray-300 space-y-2">
                            {car.features.map((feature, index) => (
                                <li key={index}>{feature}</li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CarDetailPage;