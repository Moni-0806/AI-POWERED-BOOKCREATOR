import { Quote, Star } from 'lucide-react';
import { TESTIMONIALS, TESTIMONIAL_STATS } from '../../utils/data';

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-20 sm:py-24 lg:py-28 bg-gradient-to-b from-[#F7F4EA] via-[#FCFBF7] to-white"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-50 border border-amber-200/80 text-xs font-semibold text-amber-800">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B91C1C]" />
            <span>Testimonials</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-slate-950 leading-[1.15]">
            Loved by Creators
            <span className="block mt-0.5 bg-gradient-to-r from-[#0E6B47] via-[#B45309] to-[#B91C1C] bg-clip-text text-transparent">
              Everywhere
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Don&apos;t just take our word for it. Here&apos;s what our users have
            to say about their experience.
          </p>
        </div>

        {/* 3-Column Testimonial Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="relative bg-white rounded-2xl p-8 border border-amber-200/60 shadow-[0_10px_30px_-14px_rgba(14,107,71,0.1)] hover:shadow-[0_20px_44px_-14px_rgba(14,107,71,0.16)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between"
            >
              {/* Floating Quote Badge (Green, Gold, Red across the 3 cards) */}
              <div
                className={`absolute -top-4 -left-3 w-10 h-10 rounded-xl bg-gradient-to-br ${item.quoteBg} shadow-lg -rotate-6 flex items-center justify-center`}
              >
                <Quote className="w-4 h-4 text-white fill-white" />
              </div>

              <div>
                {/* 5 Warm Ethiopian Gold Stars */}
                <div className="flex items-center gap-1 mb-5">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      className="w-4 h-4 text-amber-500 fill-amber-500"
                    />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="text-sm text-slate-700 leading-relaxed">
                  {item.quote}
                </p>
              </div>

              {/* Author */}
              <div className="mt-7 pt-5 border-t border-slate-100 flex items-center gap-3.5">
                <div
                  className={`w-11 h-11 rounded-full bg-gradient-to-br ${item.avatarBg} text-white text-xs font-bold flex items-center justify-center shadow-sm ring-2 ${item.ringClass}`}
                >
                  {item.initials}
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-950">
                    {item.name}
                  </div>
                  <div className="text-xs text-slate-500">{item.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Summary Stats */}
        <div className="mt-20 max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          {TESTIMONIAL_STATS.map((stat) => (
            <div
              key={stat.label}
              className="relative overflow-hidden py-5 px-6 rounded-2xl bg-white border border-amber-200/60 shadow-2xs"
            >
              <div className={`mx-auto mb-3 w-10 h-1 rounded-full ${stat.accent}`} />
              <div className="text-3xl font-extrabold text-slate-950 tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs font-medium text-slate-500 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
