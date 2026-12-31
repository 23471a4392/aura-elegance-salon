import React, { useState } from 'react';
import { CustomerReviewRecord } from '../../data/reviewsAndFeedbackData';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Star, Send } from 'lucide-react';

export interface CustomerFeedbackFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  serviceName?: string;
  specialistName?: string;
  customerName?: string;
  onSubmitFeedback: (review: Partial<CustomerReviewRecord>) => void;
}

export const CustomerFeedbackFormModal: React.FC<CustomerFeedbackFormModalProps> = ({
  isOpen,
  onClose,
  serviceName = 'Bespoke Hair Transformation',
  specialistName = 'Kavita Nair',
  customerName = 'Ananya Deshmukh',
  onSubmitFeedback,
}) => {
  if (!isOpen) return null;

  const [rating, setRating] = useState<number>(5);
  const [ambianceRating, setAmbianceRating] = useState<number>(5);
  const [cleanlinessRating, setCleanlinessRating] = useState<number>(5);
  const [title, setTitle] = useState('');
  const [comments, setComments] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitFeedback({
      customerName,
      serviceName,
      specialistName,
      rating,
      reviewTitle: title || 'Exceptional Treatment Experience',
      comment: comments,
      date: new Date().toISOString().split('T')[0],
      verifiedVisit: true,
    });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="md"
      title="Share Your Salon Experience"
      subtitle={`Review for ${serviceName} with ${specialistName}`}
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        {/* Overall Star Rating */}
        <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2">
          <span className="text-[10px] uppercase font-bold text-stone-400">
            Overall Treatment Rating
          </span>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                className="p-1 hover:scale-110 transition-transform cursor-pointer"
              >
                <Star
                  className={`w-7 h-7 ${
                    star <= rating
                      ? 'fill-amber-400 text-amber-400'
                      : 'text-stone-300'
                  }`}
                />
              </button>
            ))}
          </div>
          <span className="font-serif font-bold text-base text-stone-900">
            {rating === 5
              ? 'Extraordinary Luxury Experience'
              : rating === 4
              ? 'Very Good Treatment'
              : 'Average Service'}
          </span>
        </div>

        {/* Detailed Metrics */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 bg-white rounded-xl border border-[#E8DFC8] space-y-1">
            <span className="text-[10px] font-bold text-stone-500 uppercase block">Ambiance & Comfort</span>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setAmbianceRating(s)}
                  className="cursor-pointer"
                >
                  <Star
                    className={`w-4 h-4 ${s <= ambianceRating ? 'fill-amber-400 text-amber-400' : 'text-stone-300'}`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="p-3 bg-white rounded-xl border border-[#E8DFC8] space-y-1">
            <span className="text-[10px] font-bold text-stone-500 uppercase block">Hygiene & Cleanliness</span>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setCleanlinessRating(s)}
                  className="cursor-pointer"
                >
                  <Star
                    className={`w-4 h-4 ${s <= cleanlinessRating ? 'fill-amber-400 text-amber-400' : 'text-stone-300'}`}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        <Input
          label="Headline Summary"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Unmatched scalp massage by Kavita!"
          isRequired
        />

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
            Detailed Review & Feedback
          </label>
          <textarea
            rows={3}
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            placeholder="Tell us about the therapist expertise, consultation quality, and comfort..."
            className="w-full text-xs text-stone-900 bg-white border border-[#E8DFC8] rounded-xl p-3 outline-none"
            required
          />
        </div>

        <div className="pt-4 border-t border-[#F3EDE2] flex items-center justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm" leftIcon={<Send className="w-3.5 h-3.5" />}>
            Submit Feedback
          </Button>
        </div>
      </form>
    </Modal>
  );
};
