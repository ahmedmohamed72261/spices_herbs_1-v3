import { FC } from 'react';
import Link from 'next/link';
import { FiArrowRight, FiArrowLeft } from 'react-icons/fi';
import { getAssetUrl } from '@/lib/api';
import { useAppStore } from '@/store';

interface ProductCardProps {
  id: number | string;
  name: string;
  category: string;
  description: string;
  image?: string | null;
  isFeatured?: boolean;
}

const ProductCard: FC<ProductCardProps> = ({
  id,
  name,
  category,
  description,
  image,
  isFeatured = false,
}) => {
  const { language } = useAppStore();
  const isEn = language === 'en';
  const viewDetailsLabel = isEn ? 'Explore Product' : 'عرض التفاصيل';
  const Arrow = isEn ? FiArrowRight : FiArrowLeft;

  return (
    <Link href={`/products/${id}`} className="block h-full group">
      <article className="h-full rounded-[26px] overflow-hidden glass-luxury hover:border-[#10b981]/50 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col relative p-4">
        <div className="relative overflow-hidden aspect-[4/3] rounded-[18px] bg-[#e6efe9] dark:bg-[#0a100c] w-full">
          <div className={`absolute top-3 ${isEn ? 'left-3' : 'right-3'} z-20 flex flex-wrap gap-1.5`}>
            <span className="text-[10px] px-3 py-1 rounded-full bg-[#070b08]/80 border border-[#10b981]/35 text-[#34d399] uppercase font-extrabold tracking-wider backdrop-blur-md">
              {category}
            </span>
            {isFeatured && (
              <span className="text-[10px] px-3 py-1 rounded-full bg-[#e9c46a] text-[#070b08] uppercase font-extrabold tracking-wider shadow-sm">
                {isEn ? '100% Natural' : '100% طبيعي'}
              </span>
            )}
          </div>

          {image ? (
            <img
              src={getAssetUrl(image)}
              alt={name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
                {isEn ? 'No Image' : 'لا توجد صورة'}
              </span>
            </div>
          )}
        </div>

        <div className="pt-5 pb-1 px-2 flex flex-col flex-grow text-center">
          <h3 className="font-headline-sm text-lg font-bold text-[#0f2419] dark:text-white mb-1.5 line-clamp-1 group-hover:text-[#10b981] dark:group-hover:text-[#34d399] transition-colors">
            {name}
          </h3>
          <p className="font-body-sm text-xs text-[#4a6355] dark:text-neutral-300 leading-relaxed line-clamp-2 mb-5 flex-grow">
            {description}
          </p>

          <div className="mt-auto w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#5B8C51] to-[#10b981] text-white py-2.5 px-5 text-xs font-extrabold uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(16,185,129,0.22)] group-hover:brightness-110">
            <span>{viewDetailsLabel}</span>
            <Arrow className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </article>
    </Link>
  );
};

export default ProductCard;
