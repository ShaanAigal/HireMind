import React from 'react';

const NavLink = ({ href, children, onClick }) => (
    <a href={href} onClick={onClick} className="text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors text-lg font-medium relative after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:w-0 after:h-[2px] after:bg-blue-500 dark:after:bg-blue-400 after:transition-all after:duration-300 hover:after:w-full">
        {children}
    </a>
);

export default NavLink;

