
import React from 'react';
import { useParams } from 'react-router-dom';
import { CARS } from '../constants';

const PaymentPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const car = CARS.find(c => c.id === id);

    return (
        <div className="min-h-[calc(100vh-160px)] flex items-center justify-center p-6 bg-black animate-fadeIn">
            <div className="w-full max-w-4xl bg-gray-900 rounded-lg shadow-2xl p-8">
                <h1 className="text-3xl font-bold text-center text-white mb-2">Checkout</h1>
                {car && (
                    <p className="text-center text-amber-400 text-xl mb-8">You are purchasing: {car.name}</p>
                )}
                <form onSubmit={(e) => { e.preventDefault(); alert('Thank you for your purchase!'); }}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Billing Address */}
                        <div>
                            <h3 className="text-xl font-semibold text-white mb-4">Billing Address</h3>
                            <div className="space-y-4">
                                <input type="text" placeholder="Full Name" required className="w-full p-3 bg-gray-800 rounded-md border border-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400" />
                                <input type="email" placeholder="Email" required className="w-full p-3 bg-gray-800 rounded-md border border-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400" />
                                <input type="text" placeholder="Address" required className="w-full p-3 bg-gray-800 rounded-md border border-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400" />
                                <input type="text" placeholder="City" required className="w-full p-3 bg-gray-800 rounded-md border border-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400" />
                                <div className="flex space-x-4">
                                    <input type="text" placeholder="State" required className="w-1/2 p-3 bg-gray-800 rounded-md border border-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400" />
                                    <input type="text" placeholder="Zip Code" required className="w-1/2 p-3 bg-gray-800 rounded-md border border-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400" />
                                </div>
                            </div>
                        </div>

                        {/* Payment Details */}
                        <div>
                            <h3 className="text-xl font-semibold text-white mb-4">Payment Details</h3>
                            <div className="space-y-4">
                                <input type="text" placeholder="Name on Card" required className="w-full p-3 bg-gray-800 rounded-md border border-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400" />
                                <input type="text" placeholder="Card Number" required className="w-full p-3 bg-gray-800 rounded-md border border-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400" />
                                <input type="text" placeholder="Exp Month (e.g., January)" required className="w-full p-3 bg-gray-800 rounded-md border border-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400" />
                                <div className="flex space-x-4">
                                    <input type="number" placeholder="Exp Year" required className="w-1/2 p-3 bg-gray-800 rounded-md border border-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400" />
                                    <input type="text" placeholder="CVV" required className="w-1/2 p-3 bg-gray-800 rounded-md border border-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400" />
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <button type="submit" className="w-full mt-8 bg-amber-400 hover:bg-amber-500 text-black font-bold py-4 px-4 rounded-lg text-lg transition-colors duration-300">
                        Proceed to Checkout
                    </button>
                </form>
            </div>
        </div>
    );
};

export default PaymentPage;