import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  PlusCircle, AlertCircle, CheckCircle2,
  Sparkles, ArrowLeft, ShieldCheck 
} from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';

export default function SellPage() {
  const navigate = useNavigate();
  const { categories, categoriesLoading, categoriesError, loadCategories, addItem } = useMarketplace();

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    categoryId: '',
    price: '',
    condition: 'Good',
    description: '',
    sellerName: '',
    sellerContact: ''
  });

  // Errors State
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setSubmitError('');
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Item title is required';
    }

    if (!formData.categoryId) {
      newErrors.categoryId = 'Please select a GIKI category';
    }

    if (formData.price === '') {
      newErrors.price = 'Price is required in Rupees';
    } else if (isNaN(Number(formData.price)) || Number(formData.price) < 0) {
      newErrors.price = 'Enter a valid price in PKR of Rs. 0 or more';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Please describe the item condition and features';
    }

    if (!formData.sellerName.trim()) {
      newErrors.sellerName = 'Your name is required';
    }

    if (!formData.sellerContact.trim()) {
      newErrors.sellerContact = 'Your contact information is required';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      window.scrollTo({ top: 100, behavior: 'smooth' });
      return;
    }

    setIsSubmitting(true);

    const listing = {
      title: formData.title.trim(),
      description: formData.description.trim(),
      price: Number(formData.price),
      category_id: Number(formData.categoryId),
      condition: formData.condition,
      seller_name: formData.sellerName.trim(),
      seller_contact: formData.sellerContact.trim()
    };

    try {
      const newId = await addItem(listing);
      setIsSubmitting(false);
      setSubmittedSuccess(true);
      navigate(`/item/${newId}`);
    } catch (error) {
      setIsSubmitting(false);
      setSubmitError(error.message);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 pb-16">
      
      <div>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-navy-secondary hover:text-brand transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to GIKI Marketplace</span>
        </Link>
      </div>

      {/* Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-surface border border-subtle-border shadow-card flex items-start justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-light text-brand text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>GIKI Student Desk</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-navy">
            Post an Item in GIKI
          </h1>
          <p className="text-xs sm:text-sm text-navy-secondary mt-1">
            Share a listing with its price, condition, and seller contact information.
          </p>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 text-xs text-status-green font-bold bg-status-greenLight px-3 py-1.5 rounded-full">
          <ShieldCheck className="w-4 h-4" />
          <span>No Fees</span>
        </div>
      </div>

      {/* Success banner */}
      {submittedSuccess && (
        <div className="p-4 rounded-2xl bg-status-greenLight border border-status-green/30 flex items-center gap-3 animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-status-green flex-shrink-0" />
          <div>
            <h4 className="text-sm font-bold text-status-green">Listing Published in GIKI Mart!</h4>
            <p className="text-xs text-navy-secondary mt-0.5">Opening your live listing now...</p>
          </div>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="p-6 sm:p-8 rounded-3xl bg-surface border border-subtle-border shadow-card space-y-6">
        
        {/* Title */}
        <div>
          <label className="block text-xs font-bold text-navy mb-1.5">
            Title <span className="text-status-error">*</span>
          </label>
          <input
            type="text"
            name="title"
            placeholder="e.g. Casio fx-991EX ClassWiz Calculator"
            value={formData.title}
            onChange={handleChange}
            className={`w-full px-4 py-3 rounded-2xl border text-sm text-navy bg-canvas focus:bg-white focus:outline-none transition-all ${
              errors.title
                ? 'border-status-error focus:ring-1 focus:ring-status-error'
                : 'border-subtle-border focus:border-brand focus:ring-2 focus:ring-brand/10'
            }`}
          />
          {errors.title && (
            <p className="flex items-center gap-1 text-xs text-status-error font-semibold mt-1.5">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{errors.title}</span>
            </p>
          )}
        </div>

        {/* Category & Condition */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-navy mb-1.5">
              Category <span className="text-status-error">*</span>
            </label>
            <select
              name="categoryId"
              value={formData.categoryId}
              onChange={handleChange}
              disabled={categoriesLoading || !!categoriesError}
              className="w-full px-4 py-3 rounded-2xl border border-subtle-border text-sm text-navy bg-canvas focus:bg-white focus:border-brand focus:outline-none transition-all cursor-pointer"
            >
              <option value="" disabled>Select a category</option>
              {categories.map((c) => (
                <option key={c.id} value={c.apiId}>
                  {c.name}
                </option>
              ))}
            </select>
            {errors.categoryId && (
              <p className="flex items-center gap-1 text-xs text-status-error font-semibold mt-1.5">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{errors.categoryId}</span>
              </p>
            )}
            {categoriesError && (
              <div className="mt-1.5">
                <p className="text-xs text-status-error font-semibold">{categoriesError}</p>
                <button type="button" onClick={loadCategories} className="text-xs font-bold text-brand mt-1">
                  Retry loading categories
                </button>
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-navy mb-1.5">
              Condition <span className="text-status-error">*</span>
            </label>
            <select
              name="condition"
              value={formData.condition}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-2xl border border-subtle-border text-sm text-navy bg-canvas focus:bg-white focus:border-brand focus:outline-none transition-all cursor-pointer"
            >
              <option value="New">New</option>
              <option value="Like New">Like New</option>
              <option value="Good">Good</option>
              <option value="Fair">Fair</option>
            </select>
          </div>
        </div>

        {/* Price in PKR Rupees */}
        <div>
            <label className="block text-xs font-bold text-navy mb-1.5">
              Price (PKR Rupees) <span className="text-status-error">*</span>
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-muted font-bold text-xs">Rs.</span>
              <input
                type="number"
                name="price"
                min="0"
                step="any"
                placeholder="4500"
                value={formData.price}
                onChange={handleChange}
                className={`w-full pl-10 pr-4 py-3 rounded-2xl border text-sm text-navy bg-canvas focus:bg-white focus:outline-none transition-all ${
                  errors.price
                    ? 'border-status-error focus:ring-1 focus:ring-status-error'
                    : 'border-subtle-border focus:border-brand'
                }`}
              />
            </div>
            {errors.price && (
              <p className="flex items-center gap-1 text-xs text-status-error font-semibold mt-1.5">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{errors.price}</span>
              </p>
            )}
        </div>

        {/* Description */}
        <div>
          <label className="block text-xs font-bold text-navy mb-1.5">
            Description <span className="text-status-error">*</span>
          </label>
          <textarea
            name="description"
            rows={3}
            placeholder="Describe course codes it applies to (e.g. MATH 101, EE 211), condition, or hostel details..."
            value={formData.description}
            onChange={handleChange}
            className={`w-full px-4 py-3 rounded-2xl border text-sm text-navy bg-canvas focus:bg-white focus:outline-none transition-all resize-y ${
              errors.description
                ? 'border-status-error focus:ring-1 focus:ring-status-error'
                : 'border-subtle-border focus:border-brand'
            }`}
          />
          {errors.description && (
            <p className="flex items-center gap-1 text-xs text-status-error font-semibold mt-1.5">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{errors.description}</span>
            </p>
          )}
        </div>

        {/* Seller Info */}
        <div className="space-y-4 pt-2 border-t border-subtle-border">
          <h3 className="text-xs font-bold uppercase tracking-wider text-navy-muted">
            Seller Contact
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-navy mb-1.5">
                Your Full Name <span className="text-status-error">*</span>
              </label>
              <input
                type="text"
                name="sellerName"
                placeholder="e.g. Hamza Tariq"
                value={formData.sellerName}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-2xl border text-sm text-navy bg-canvas focus:bg-white focus:outline-none transition-all ${
                  errors.sellerName
                    ? 'border-status-error focus:ring-1 focus:ring-status-error'
                    : 'border-subtle-border focus:border-brand'
                }`}
              />
              {errors.sellerName && (
                <p className="flex items-center gap-1 text-xs text-status-error font-semibold mt-1.5">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{errors.sellerName}</span>
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-navy mb-1.5">
                Contact Information <span className="text-status-error">*</span>
              </label>
              <input
                type="text"
                name="sellerContact"
                placeholder="Email address or phone number"
                value={formData.sellerContact}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-2xl border text-sm text-navy bg-canvas focus:bg-white focus:outline-none transition-all ${
                  errors.sellerContact
                    ? 'border-status-error focus:ring-1 focus:ring-status-error'
                    : 'border-subtle-border focus:border-brand'
                }`}
              />
              {errors.sellerContact && (
                <p className="flex items-center gap-1 text-xs text-status-error font-semibold mt-1.5">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{errors.sellerContact}</span>
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-4 border-t border-subtle-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-navy-muted">
            Listings are published to the Student Marketplace.
          </p>

          <button
            type="submit"
            disabled={isSubmitting || categoriesLoading || !!categoriesError}
            className="w-full sm:w-auto px-8 py-3.5 bg-brand hover:bg-brand-hover text-white text-sm font-bold rounded-full shadow-glow transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <PlusCircle className="w-4 h-4" />
            <span>{isSubmitting ? 'Publishing...' : 'Publish Listing'}</span>
          </button>
        </div>
        {submitError && (
          <p role="alert" className="text-sm text-status-error font-semibold">{submitError}</p>
        )}

      </form>

    </div>
  );
}
