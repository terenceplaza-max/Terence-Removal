import React from 'react';
import { createRoot } from 'react-dom/client';
import ProductList from './ProductList';
import { FiBox } from 'react-icons/fi';

function App() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 font-sans">
            {/* Top Bar */}
            <div className="bg-white border-b border-gray-200 shadow-sm">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl shadow-lg shadow-blue-500/20">
                            <FiBox className="text-white text-xl" />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-gray-900">Product Inventory</h1>
                            <p className="text-xs text-gray-500">Manage your products efficiently</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-6 py-8">
                <ProductList />
            </div>
        </div>
    );
}

export default App;

const container = document.getElementById('app');
if (container) {
    const root = createRoot(container);
    root.render(<App />);
}
