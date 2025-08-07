import React from 'react';
import { Sun, Moon } from 'lucide-react';

//sexy theme change
const ThemeToggle = ({ theme, setTheme }) => (
    <button
        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        className="p-2 rounded-full bg-gray-200 dark:bg-white/10 text-gray-800 dark:text-gray-200 border border-transparent dark:border-white/20 hover:bg-gray-300 dark:hover:bg-white/20 transition-colors"
    >
        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
    </button>
);

export default ThemeToggle;