import { Link } from 'react-router-dom';
import {
  BookOpen,
  ChevronRight,
  Download,
  Library,
  Lightbulb,
} from 'lucide-react';
import { FEATURES } from '../../utils/data';

const ICON_MAP = {
  lightbulb: Lightbulb,
  book: BookOpen,
  download: Download,
  library: Library,
};

export default function Features() {
  return (
    <section id="features" className="py-20 sm:py-24 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/70 text-xs font-semibold text-[#0E6B47]">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            <span>Features</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-slate-950 leading-[1.15]">
            Everything You Need to
            <span className="block mt-0.5 bg-gradient-to-r from-[#0E6B47] via-[#15803D] to-[#B45309] bg-clip-text text-transparent">
              Create Your Book
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
            Our platform is packed with powerful features to help you write,
            design, and publish your book effortlessly.
          </p>
        </div>

        {/* 4-Column Feature Cards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature) => {
            const Icon = ICON_MAP[feature.iconName] || Lightbulb;
            const isHighlighted = feature.featured;

            return (
              <div
                key={feature.id}
                className={`group relative overflow-hidden rounded-2xl p-7 bg-[#FCFBF7]/65 transition-all duration-200 flex flex-col justify-between ${
                  isHighlighted
                    ? 'border border-amber-300/80 bg-white shadow-[0_18px_40px_-15px_rgba(180,83,9,0.14)] -translate-y-0.5'
                    : 'border border-slate-200/80 shadow-xs hover:bg-white hover:border-emerald-200/90 hover:shadow-[0_18px_40px_-15px_rgba(14,107,71,0.14)] hover:-translate-y-0.5'
                }`}
              >
                {/* Subtle top accent bar */}
                <div
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${feature.accentBar} ${
                    isHighlighted
                      ? 'opacity-100'
                      : 'opacity-0 group-hover:opacity-100'
                  } transition-opacity`}
                />

                <div>
                  <div
                    className={`w-12 h-12 rounded-xl ${feature.iconBg} flex items-center justify-center shadow-md mb-6 group-hover:scale-105 transition-transform`}
                  >
                    <Icon className="w-5 h-5 text-white" strokeWidth={2.2} />
                  </div>

                  <h3 className="text-[17px] font-bold text-slate-950 mb-2.5">
                    {feature.title}
                  </h3>

                  <p className="text-[13px] text-slate-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                <Link
                  to="/register"
                  className={`mt-6 inline-flex items-center gap-1 text-xs font-semibold text-[#0E6B47] hover:text-[#B45309] transition-all ${
                    isHighlighted
                      ? 'opacity-100'
                      : 'opacity-0 group-hover:opacity-100'
                  }`}
                >
                  <span>Learn more</span>
                  <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
