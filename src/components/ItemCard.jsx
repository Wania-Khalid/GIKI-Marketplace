import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, PackageOpen } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';

export default function ItemCard({ item }) {
  const { toggleSaveItem, isItemSaved } = useMarketplace();
  const saved = isItemSaved(item.id) || item.isLiked;

  return (
    <div className="group relative flex flex-col transition-all duration-200">
      
      {/* 1. Upper Product Image Box (Dribbble soft tinted container) */}
      <div className="relative aspect-square sm:aspect-[4/3] w-full bg-[#EEF2F7] rounded-2xl sm:rounded-3xl overflow-hidden p-3 sm:p-4 flex items-center justify-center transition-transform duration-200 group-hover:scale-[1.02]">
        
        <PackageOpen className="w-12 h-12 text-brand/60 stroke-[1.4]" />

        {/* Condition pill */}
        {item.isNew ? (
          <span className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-surface text-brand text-[10px] font-bold shadow-xs">
            NEW
          </span>
        ) : (
          <span className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-surface/90 text-navy-secondary text-[10px] font-semibold backdrop-blur-xs">
            {item.condition}
          </span>
        )}

      </div>

      {/* 2. Content Details below image */}
      <div className="pt-3 px-1 flex flex-col gap-1">
        
        {/* Listing date */}
        <div className="flex items-center justify-between text-[11px] font-medium text-navy-muted">
          <span>{item.createdAt || 'Recently added'}</span>
        </div>

        {/* Title & Size row */}
        <div className="flex items-start justify-between gap-2 mt-0.5">
          <Link
            to={`/item/${item.id}`}
            className="text-sm font-semibold text-navy leading-snug line-clamp-1 group-hover:text-brand transition-colors"
          >
            {item.title}
          </Link>

        </div>

        {/* Price in PKR Rupees & Heart Row */}
        <div className="flex items-center justify-between pt-0.5">
          <span className="text-base sm:text-lg font-bold text-navy">
            Rs. {Number(item.price).toLocaleString()}
          </span>

          <button
            type="button"
            onClick={(e) => toggleSaveItem(item.id, e)}
            title={saved ? 'Favorited' : 'Add to favorites'}
            className="p-1 rounded-full text-navy-muted hover:text-coral transition-colors"
          >
            <Heart
              className={`w-4 h-4 sm:w-4.5 sm:h-4.5 transition-colors ${
                saved
                  ? 'fill-coral text-coral'
                  : 'text-navy-muted hover:text-coral'
              }`}
            />
          </button>
        </div>

      </div>

      {/* Clickable Card Link covering the container */}
      <Link
        to={`/item/${item.id}`}
        aria-label={`View ${item.title}`}
        className="absolute inset-0 z-0"
      />
      <div className="pointer-events-none relative z-10" />
    </div>
  );
}
