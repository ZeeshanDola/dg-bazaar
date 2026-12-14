import { useMemo, useState, type FormEvent } from 'react';
import { MessageSquarePlus, Star } from 'lucide-react';
import { useDirectory } from '../../../context/DirectoryContext';
import type { Review } from '../types';

interface RatingsSectionProps {
  shopId: string;
  rating: number;
  reviewCount: number;
  reviews: Review[];
}

export function RatingsSection({
  shopId,
  rating,
  reviewCount,
  reviews,
}: RatingsSectionProps) {
  const { addReview } = useDirectory();
  const [formOpen, setFormOpen] = useState(false);
  const [author, setAuthor] = useState('');
  const [neighborhood, setNeighborhood] = useState('Model Town');
  const [score, setScore] = useState(5);
  const [comment, setComment] = useState('');

  const distribution = useMemo(() => {
    const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    for (const r of reviews) {
      const clamped = Math.min(5, Math.max(1, Math.round(r.rating))) as
        | 1
        | 2
        | 3
        | 4
        | 5;
      counts[clamped] += 1;
    }
    const total = Math.max(reviews.length, 1);
    return [5, 4, 3, 2, 1].map((stars) => {
      const count = counts[stars as 1 | 2 | 3 | 4 | 5];
      return {
        stars,
        count,
        percent: Math.round((count / total) * 100),
      };
    });
  }, [reviews]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !comment.trim()) return;

    addReview(shopId, {
      author: author.trim(),
      neighborhood: neighborhood.trim() || 'Dera Ghazi Khan',
      rating: score,
      comment: comment.trim(),
    });

    setAuthor('');
    setComment('');
    setScore(5);
    setFormOpen(false);
  };

  return (
    <section aria-labelledby="ratings-heading" className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="ratings-heading"
            className="font-display text-2xl font-semibold tracking-tight text-slate-900"
          >
            Ratings & Reviews
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Feedback from shoppers across Dera Ghazi Khan neighborhoods.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setFormOpen((prev) => !prev)}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
        >
          <MessageSquarePlus className="h-3.5 w-3.5 text-[#0F5257]" aria-hidden="true" />
          {formOpen ? 'Cancel review' : 'Write a review'}
        </button>
      </div>

      {formOpen && (
        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-slate-200 bg-white p-6"
        >
          <h3 className="text-sm font-semibold text-slate-900">
            Share your experience
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label
                htmlFor="review-author"
                className="block text-xs font-medium text-slate-700"
              >
                Your name
              </label>
              <input
                id="review-author"
                type="text"
                required
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="e.g. Hamza Leghari"
                className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-900 focus:border-[#0F5257] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="review-neighborhood"
                className="block text-xs font-medium text-slate-700"
              >
                Neighborhood
              </label>
              <input
                id="review-neighborhood"
                type="text"
                value={neighborhood}
                onChange={(e) => setNeighborhood(e.target.value)}
                placeholder="e.g. Model Town"
                className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-900 focus:border-[#0F5257] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="review-rating"
                className="block text-xs font-medium text-slate-700"
              >
                Rating
              </label>
              <select
                id="review-rating"
                value={score}
                onChange={(e) => setScore(Number(e.target.value))}
                className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:border-[#0F5257] focus:outline-none"
              >
                <option value={5}>5 Stars — Excellent</option>
                <option value={4}>4 Stars — Very good</option>
                <option value={3}>3 Stars — Satisfactory</option>
                <option value={2}>2 Stars — Fair</option>
                <option value={1}>1 Star — Needs improvement</option>
              </select>
            </div>
          </div>

          <div className="mt-4">
            <label
              htmlFor="review-comment"
              className="block text-xs font-medium text-slate-700"
            >
              Review
            </label>
            <textarea
              id="review-comment"
              required
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share product quality, pricing transparency, or service notes..."
              className="mt-1.5 w-full rounded-lg border border-slate-200 p-3 text-sm text-slate-900 focus:border-[#0F5257] focus:outline-none"
            />
          </div>

          <div className="mt-4 flex justify-end">
            <button
              type="submit"
              className="rounded-lg bg-[#0F5257] px-5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#0B3F43] whitespace-nowrap shrink-0"
            >
              Post review
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Rating Breakdown Summary */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-4">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-4xl font-semibold text-slate-900 tabular-nums">
              {rating.toFixed(1)}
            </span>
            <div>
              <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
                {[1, 2, 3, 4, 5].map((idx) => (
                  <Star
                    key={idx}
                    className={`h-4 w-4 ${
                      idx <= Math.round(rating)
                        ? 'fill-amber-500 text-amber-500'
                        : 'text-slate-200'
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="mt-1 text-xs text-slate-500 tabular-nums">
                Based on {reviewCount} local reviews
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-2.5 border-t border-slate-100 pt-5">
            {distribution.map((row) => (
              <div key={row.stars} className="flex items-center gap-3 text-xs">
                <span className="w-8 font-mono text-slate-600 tabular-nums shrink-0">
                  {row.stars} ★
                </span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-[#0F5257]"
                    style={{ width: `${row.percent}%` }}
                  />
                </div>
                <span className="w-8 text-right font-mono text-slate-500 tabular-nums shrink-0">
                  {row.count}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Individual Reviews */}
        <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white lg:col-span-8">
          {reviews.map((review) => (
            <article key={review.id} className="p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    {review.author}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {review.neighborhood} · {review.date}
                  </p>
                </div>

                <div
                  className="inline-flex items-center gap-1 font-mono text-xs font-medium text-slate-800 tabular-nums"
                  aria-label={`Rated ${review.rating} out of 5`}
                >
                  <Star
                    className="h-3.5 w-3.5 fill-amber-500 text-amber-500"
                    aria-hidden="true"
                  />
                  {review.rating.toFixed(1)}
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {review.comment}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
