import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Appointment } from '../../types';
import { X, Star, Sparkles, AlertCircle, CheckCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

interface FeedbackModalProps {
  appointment: Appointment | null;
  onClose: () => void;
}

export const FeedbackModal: React.FC<FeedbackModalProps> = ({ appointment, onClose }) => {
  const { submitFeedback } = useApp();

  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [isComplaint, setIsComplaint] = useState(false);
  const [complaintText, setComplaintText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!appointment) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;

    submitFeedback({
      appointmentId: appointment.id,
      rating,
      comment,
      isComplaint,
      complaintText: isComplaint ? complaintText : undefined,
    });

    setSubmitted(true);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#8C2D4A', '#D4AF37'],
    });

    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden border border-[#E8DFC8]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#2D2422] text-[#F3EDE2] border-b border-stone-800">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#D4AF37]" />
            <h3 className="font-serif font-bold text-base tracking-wide">
              Rate Your Experience
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        {submitted ? (
          <div className="p-8 text-center bg-[#FAF7F2]">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center mb-3">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h4 className="font-serif text-xl font-bold text-stone-900 mb-1">
              Feedback Submitted!
            </h4>
            <p className="text-xs text-stone-600">
              Thank you for helping us maintain the highest standard of luxury care.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 bg-[#FAF7F2] space-y-4">
            {/* Service & Beautician Overview */}
            <div className="p-3.5 bg-white rounded-xl border border-[#E8DFC8] flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase font-bold text-[#8C2D4A]">Completed Service</p>
                <h5 className="font-bold text-sm text-stone-900">{appointment.serviceName}</h5>
                <p className="text-xs text-stone-500">Specialist: {appointment.beauticianName}</p>
              </div>
              <div className="text-right text-xs text-stone-400">
                <span>{appointment.date}</span>
              </div>
            </div>

            {/* Interactive Star Rating */}
            <div className="text-center py-2">
              <label className="block text-xs font-semibold text-stone-600 uppercase tracking-wider mb-2">
                Overall Satisfaction Rating
              </label>
              <div className="flex items-center justify-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => setRating(star)}
                    className="p-1 transition-transform hover:scale-115 focus:outline-none"
                  >
                    <Star
                      className={`w-8 h-8 ${
                        star <= (hoverRating || rating)
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-stone-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
              <p className="text-xs font-semibold text-[#8C2D4A] mt-1.5">
                {
                  ['Needs Improvement', 'Fair Experience', 'Good Treatment', 'Very Good', 'Exceptional Luxury'][
                    rating - 1
                  ]
                }
              </p>
            </div>

            {/* Comment */}
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Your Review / Consultation Experience *
              </label>
              <textarea
                rows={3}
                required
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your feedback about the specialist's technique, comfort, hygiene, and results..."
                className="w-full p-3 rounded-xl border border-stone-300 bg-white text-xs text-stone-900 focus:outline-none focus:border-[#8C2D4A]"
              />
            </div>

            {/* Optional Complaint Toggle */}
            <div className="p-3.5 bg-white rounded-xl border border-[#E8DFC8] space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isComplaint}
                  onChange={(e) => setIsComplaint(e.target.checked)}
                  className="rounded text-[#8C2D4A] focus:ring-[#8C2D4A]"
                />
                <span className="text-xs font-semibold text-rose-800 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  File a Formal Complaint / Concern to Manager
                </span>
              </label>

              {isComplaint && (
                <textarea
                  rows={2}
                  value={complaintText}
                  onChange={(e) => setComplaintText(e.target.value)}
                  placeholder="Describe your issue or dissatisfaction. Manager Rajesh Kumar will be alerted immediately..."
                  className="w-full p-2.5 rounded-lg border border-rose-200 bg-rose-50 text-xs text-stone-900 focus:outline-none focus:border-rose-400"
                />
              )}
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-stone-600 hover:bg-stone-200/60 rounded-xl"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 bg-[#8C2D4A] hover:bg-[#6E1F36] text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-md transition-all"
              >
                Submit Feedback
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
