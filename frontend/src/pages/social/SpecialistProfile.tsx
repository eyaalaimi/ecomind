import React from 'react';

// A premium placeholder component for a specialist profile page.
// This uses Tailwind CSS utilities, a custom Inter font, and a glassmorphism card.

export default function SpecialistProfile() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-100 via-white to-gray-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 flex items-center justify-center p-6">
            <div className="max-w-md w-full bg-white/30 dark:bg-gray-800/30 backdrop-blur-lg rounded-xl shadow-xl p-8 space-y-6">
                <div className="flex items-center space-x-4">
                    <div className="w-20 h-20 bg-gray-300 dark:bg-gray-600 rounded-full flex items-center justify-center text-2xl font-bold text-gray-700 dark:text-gray-200">
                        A
                    </div>
                    <div>
                        <h1 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">Alexandra Doe</h1>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Environmental Specialist</p>
                    </div>
                </div>
                <p className="text-gray-800 dark:text-gray-200 leading-relaxed">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent vel ligula scelerisque, finibus odio a, maximus
                    ligula. Curabitur non nulla sit amet nisl tempus convallis.
                </p>
                <button className="w-full py-2 bg-primary-500 hover:bg-primary-600 text-primary-foreground font-medium rounded-md transition-colors">
                    Book a Consultation
                </button>
            </div>
        </div>
    );
}
