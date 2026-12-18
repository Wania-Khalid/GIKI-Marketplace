import React from 'react';
import { ShoppingBag, HeartHandshake, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useMarketplace } from '../context/MarketplaceContext';

export default function Footer() {
  const { categories } = useMarketplace();

  return (
    <footer className="bg-surface border-t border-subtle-border mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-coral flex items-center justify-center text-white font-bold text-xs">
                <span>On</span>
              </div>
              <span className="text-lg font-bold text-navy">
                Campus<span className="text-brand">Mart</span>
                <span className="ml-2 text-xs font-bold text-coral uppercase tracking-wide">GIKI</span>
              </span>
            </div>
            <p className="text-sm text-navy-secondary max-w-sm leading-relaxed">
              A peer-to-peer marketplace for Ghulam Ishaq Khan Institute (GIKI) students. Browse listings, compare prices, and contact sellers directly.
            </p>
            <div className="flex items-center gap-4 text-xs text-navy-muted pt-2">
              <span className="flex items-center gap-1.5">
                <ShoppingBag className="w-4 h-4 text-brand" /> Marketplace Listings
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <HeartHandshake className="w-4 h-4 text-brand" /> Direct Seller Contact
              </span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-navy mb-4">GIKI Categories</h4>
            <ul className="space-y-2.5 text-sm text-navy-secondary">
              {categories.map((category) => (
                <li key={category.id}>
                  <Link to={`/category/${category.id}`} className="hover:text-brand transition-colors">
                    {category.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/sell" className="hover:text-brand transition-colors">Post an Item for Sale</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-navy mb-4">Seller Contact</h4>
            <div className="p-3.5 rounded-2xl bg-canvas border border-subtle-border space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-navy">
                <MapPin className="w-3.5 h-3.5 text-brand" /> Arrange handover directly
              </div>
              <p className="text-xs text-navy-secondary leading-normal">
                Use the contact information on each listing to coordinate with the seller.
              </p>
            </div>
          </div>

        </div>

        <div className="mt-12 pt-8 border-t border-subtle-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-navy-muted">
          <p>© {new Date().getFullYear()} CampusMart GIKI Edition • Topi, Swabi, KPK.</p>
          <p className="flex items-center gap-2">
            <span>Built for Ghulam Ishaq Khan Institute Students</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
