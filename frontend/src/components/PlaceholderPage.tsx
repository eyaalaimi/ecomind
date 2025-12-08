import React from 'react';
import { Link } from 'react-router-dom';

export default function PlaceholderPage({ title = "Page Under Construction" }: { title?: string }) {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
            <div className="max-w-md w-full bg-white dark:bg-gray-800 shadow-lg rounded-xl p-8 text-center space-y-6 border border-gray-100 dark:border-gray-700">
                <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-full flex items-center justify-center mx-auto text-3xl">
                    🚀
                </div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{title}</h1>
                <p className="text-gray-600 dark:text-gray-300">
                    This feature is currently being built. Stay tuned for updates!
                </p>
                <Link
                    to="/"
                    className="inline-block px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors"
                >
                    Return Home
                </Link>
            </div>
        </div>
    );
}
