import React, { useState } from 'react';
import { MenuItem } from '@/types/menu';
import Link from 'next/link';
import MegaMenu from './MegaMenu';

const menuItems: MenuItem[] = [
  {
    label: 'Home',
    href: '/',
  },
  {
    label: 'Shop',
    href: '/shop',
    megaMenu: {
      columns: [
        {
          title: 'Makeup',
          links: [
            { label: 'Face', href: '/shop/makeup/face' },
            { label: 'Eyes', href: '/shop/makeup/eyes' },
            { label: 'Lips', href: '/shop/makeup/lips' },
            { label: 'Nails', href: '/shop/makeup/nails' },
          ],
        },
        {
          title: 'Skincare',
          links: [
            { label: 'Moisturizers', href: '/shop/skincare/moisturizers' },
            { label: 'Cleansers', href: '/shop/skincare/cleansers' },
            { label: 'Serums', href: '/shop/skincare/serums' },
            { label: 'Masks', href: '/shop/skincare/masks' },
          ],
        },
      ],
      featuredProduct: {
        name: 'Bestseller Foundation',
        image: '/images/foundation.jpg', // Placeholder image
        href: '/products/bestseller-foundation',
      },
    },
  },
  {
    label: 'About Us',
    href: '/about',
  },
  {
    label: 'Contact',
    href: '/contact',
  },
];

const Header = () => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleMouseEnter = (label: string) => {
    setActiveMenu(label);
  };

  const handleMouseLeave = () => {
    setActiveMenu(null);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="bg-white shadow-md">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-gray-800">
          <Link href="/">Cosmo</Link>
        </div>
        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6">
          {menuItems.map((item) => (
            <li
              key={item.label}
              className="relative"
              onMouseEnter={() => item.megaMenu && handleMouseEnter(item.label)}
              onMouseLeave={() => item.megaMenu && handleMouseLeave()}
            >
              <Link href={item.href} className="text-gray-600 hover:text-gray-900">
                {item.label}
              </Link>
              {item.megaMenu && activeMenu === item.label && (
                <MegaMenu menu={item.megaMenu} />
              )}
            </li>
          ))}
        </ul>
        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={toggleMobileMenu} className="text-gray-600 hover:text-gray-900 focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>
      </nav>
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden">
          <ul className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {menuItems.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">
                  {item.label}
                </Link>
                {/* Mobile Mega Menu (simplified) */}
                {item.megaMenu && (
                   <ul className="pl-4">
                     {item.megaMenu.columns.map(col => (
                       <li key={col.title}>
                         <span className="font-semibold">{col.title}</span>
                         <ul className="pl-4">
                           {col.links.map(link => (
                             <li key={link.label}>
                               <Link href={link.href} className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50">
                                 {link.label}
                               </Link>
                             </li>
                           ))}
                         </ul>
                       </li>
                     ))}
                   </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;
