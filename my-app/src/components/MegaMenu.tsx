import React from 'react';
import { MegaMenu as MegaMenuType } from '@/types/menu';
import Link from 'next/link';

interface MegaMenuProps {
  menu: MegaMenuType;
}

const MegaMenu: React.FC<MegaMenuProps> = ({ menu }) => {
  return (
    <div className="absolute top-full left-0 w-full bg-white shadow-lg">
      <div className="container mx-auto px-6 py-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {menu.columns.map((column) => (
          <div key={column.title}>
            <h3 className="font-bold text-gray-800">{column.title}</h3>
            <ul className="mt-4 space-y-2">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-gray-600 hover:text-gray-900">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        {menu.featuredProduct && (
          <div>
            <h3 className="font-bold text-gray-800">Featured</h3>
            <div className="mt-4">
              <img src={menu.featuredProduct.image} alt={menu.featuredProduct.name} className="w-full h-auto" />
              <Link href={menu.featuredProduct.href}>
                <span className="block mt-2 text-gray-800 font-semibold">{menu.featuredProduct.name}</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MegaMenu;
