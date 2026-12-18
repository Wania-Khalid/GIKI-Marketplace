import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Clock, Heart,
  MessageCircle, Share2, AlertTriangle, PackageOpen, UserRound
} from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { getItem } from '../api/marketplace';
import ItemCard from '../components/ItemCard';
import SellerContactModal from '../components/SellerContactModal';

export default function ItemDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { items, itemsLoading, isItemSaved, toggleSaveItem } = useMarketplace();
  const [showContactModal, setShowContactModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [remoteResult, setRemoteResult] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState('');

  const item = items.find((i) => i.id === id) || (remoteResult?.id === id ? remoteResult.item : null);
  const saved = item ? isItemSaved(item.id) || item.isLiked : false;

  useEffect(() => {
    if (items.some((entry) => entry.id === id)) return;

    let active = true;
    setDetailLoading(true);
    setDetailError('');
    getItem(id)
      .then((result) => {
        if (active) setRemoteResult({ id, item: result });
      })
      .catch((error) => {
        if (active) setDetailError(error.message);
      })
      .finally(() => {
        if (active) setDetailLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id, items]);

  if (!item && (detailLoading || itemsLoading)) {
    return <div className="py-20 text-center text-sm text-navy-secondary">Loading listing...</div>;
  }

  if (!item) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-2xl font-bold text-navy">GIKI Listing Not Found</h2>
        <p className="text-sm text-navy-secondary mt-2">
          {detailError || 'This item may have been removed from the marketplace.'}
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-brand text-white text-sm font-semibold rounded-full"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Browse Active GIKI Listings</span>
        </Link>
      </div>
    );
  }

  // Related items in the same category
  const relatedItems = items
    .filter((i) => i.categoryId === item.categoryId && i.id !== item.id)
    .slice(0, 4);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8 pb-16">
      
      {/* Top Bar with Back, Share, and Heart */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-xs font-bold text-navy-secondary hover:text-brand transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-subtle-border bg-surface text-xs font-semibold text-navy hover:bg-inset transition-colors"
          >
            <Share2 className="w-3.5 h-3.5 text-navy-muted" />
            <span>{copied ? 'Copied!' : 'Share'}</span>
          </button>

          <button
            onClick={(e) => toggleSaveItem(item.id, e)}
            className={`p-2 rounded-full border transition-colors ${
              saved
                ? 'bg-coral text-white border-coral'
                : 'bg-surface text-navy-muted border-subtle-border hover:text-coral'
            }`}
          >
            <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      {/* Main Showcase Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Product Photo in Dribbble tinted container */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative rounded-3xl sm:rounded-4xl overflow-hidden bg-[#EEF2F7] border border-subtle-border/80 p-6 sm:p-10 flex items-center justify-center aspect-[4/3] w-full">
            <PackageOpen className="w-20 h-20 text-brand/60 stroke-[1.4]" />
            {item.isNew && (
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-surface text-brand text-xs font-bold shadow-xs">
                NEW
              </span>
            )}
          </div>

          {/* Listing condition */}
          <div className="p-4 rounded-2xl bg-surface border border-subtle-border flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-brand-light text-brand flex items-center justify-center flex-shrink-0">
              <PackageOpen className="w-5 h-5 stroke-[2]" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="text-xs text-navy-muted block">Condition</span>
              <span className="text-sm font-bold text-navy truncate block">{item.condition}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Listing Details & Seller Actions */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="p-6 sm:p-8 rounded-3xl bg-surface border border-subtle-border shadow-card space-y-6">
            
            {/* Category Pill & Time */}
            <div className="flex items-center justify-between text-xs">
              <Link
                to={`/category/${item.categoryId}`}
                className="px-3 py-1 rounded-full bg-brand-light text-brand font-bold hover:bg-brand hover:text-white transition-colors"
              >
                {item.categoryName}
              </Link>
              <span className="flex items-center gap-1 text-navy-muted font-medium">
                <Clock className="w-3.5 h-3.5" />
                <span>{item.timeAgo || item.createdAt}</span>
              </span>
            </div>

            {/* Title & Price in PKR Rupees */}
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-navy leading-snug">
                {item.title}
              </h1>

              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-3xl sm:text-4xl font-bold text-navy">
                  Rs. {Number(item.price).toLocaleString()}
                </span>
                <span className="text-xs text-navy-muted font-medium">PKR student price</span>
              </div>
            </div>

            {/* Description */}
            <div className="pt-4 border-t border-subtle-border">
              <h3 className="text-xs font-bold uppercase tracking-wider text-navy-muted mb-2">
                Listing Details
              </h3>
              <p className="text-sm text-navy-secondary leading-relaxed whitespace-pre-line">
                {item.description}
              </p>
            </div>

            {/* Contact Seller CTA Button */}
            <div className="pt-2">
              <button
                onClick={() => setShowContactModal(true)}
                className="w-full py-4 px-6 bg-brand hover:bg-brand-hover text-white text-base font-bold rounded-full shadow-glow transition-all duration-200 active:scale-[0.98] flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Contact {item.seller.name}</span>
              </button>
              <p className="text-[11px] text-navy-muted text-center mt-2.5">
                Use the contact information provided by the seller to discuss this listing.
              </p>
            </div>

          </div>

          {/* GIKI Seller Card */}
          <div className="p-6 rounded-3xl bg-surface border border-subtle-border shadow-card space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-navy-muted">
              Student Seller
            </h3>
            
            <div className="flex items-center gap-3.5">
              <div
                aria-hidden="true"
                className="w-12 h-12 rounded-full bg-brand-light text-brand flex items-center justify-center border-2 border-brand-light"
              >
                <UserRound className="w-6 h-6" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-navy text-sm truncate">{item.seller.name}</span>
                </div>
                <p className="text-xs text-navy-secondary truncate mt-0.5">{item.seller.contact}</p>
              </div>
            </div>
          </div>

          {/* GIKI Safety Reminder */}
          <div className="p-4 rounded-2xl bg-status-amberLight/40 border border-status-amber/20 flex items-start gap-2.5 text-xs text-navy-secondary">
            <AlertTriangle className="w-4 h-4 text-status-amber flex-shrink-0 mt-0.5" />
            <span>
              Contact the seller directly to arrange a safe handover.
            </span>
          </div>

        </div>

      </div>

      {/* Related Items Section */}
      {relatedItems.length > 0 && (
        <section className="pt-8 border-t border-subtle-border">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-navy">More in {item.categoryName}</h2>
            <Link
              to={`/category/${item.categoryId}`}
              className="text-xs font-bold text-brand hover:underline"
            >
              See all →
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {relatedItems.map((relItem) => (
              <ItemCard key={relItem.id} item={relItem} />
            ))}
          </div>
        </section>
      )}

      {/* Contact Seller Modal */}
      {showContactModal && (
        <SellerContactModal
          item={item}
          onClose={() => setShowContactModal(false)}
        />
      )}

    </div>
  );
}
