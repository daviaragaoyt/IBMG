
import { formatCurrency } from '../../components/StaffComponents';
import { ImageCarousel } from './ImageCarousel';
import { GlassBadge } from '@/components/liquid-glass';

// EXPORTAÇÃO 1: O Skeleton
export const ProductSkeleton = () => (
    <div className="rounded-2xl border border-gray-100 dark:border-white/5 overflow-hidden bg-white dark:bg-white/5">
        <div className="aspect-4/5 bg-gray-200 dark:bg-white/10 animate-pulse" />
        <div className="p-4 space-y-3">
            <div className="h-4 bg-gray-200 dark:bg-white/10 rounded-sm w-3/4 animate-pulse" />
            <div className="flex justify-between items-center pt-2">
                <div className="h-5 bg-gray-200 dark:bg-white/10 rounded-sm w-1/3 animate-pulse" />
                <div className="h-8 w-8 bg-gray-200 dark:bg-white/10 rounded-full animate-pulse" />
            </div>
        </div>
    </div>
);

// EXPORTAÇÃO 2: O Card Principal
export const ProductCard = ({ product, onOpen, index }: any) => {
    // CORREÇÃO IMAGEM: Adiciona prefixo se não for URL completa
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

    const fixUrl = (url: string) => {
        if (!url) return '';
        if (url.startsWith('http')) return url;
        // Remove barra inicial duplicada se houver
        const cleanPath = url.startsWith('/') ? url.substring(1) : url;
        // Remove 'uploads' duplicado se já vier no path (ex: uploads/imagem.png -> apenas imagem.png se a base já tiver uploads, ou ajusta conforme rota estática)
        // O backend serve estático em /uploads.
        return `${API_URL}/uploads/${cleanPath.replace('uploads/', '')}`;
    };

    const rawImages = product.images || (product.imageUrl ? [product.imageUrl] : []);
    const images = rawImages.map(fixUrl);

    // Selo de vidro conforme o nome do produto
    const nome = product.name.toLowerCase();
    const selo = product.category !== 'LOJA' ? ''
        : nome.includes('enchei') ? 'Coleção 2027'
            : nome.includes('ekklesia') ? 'Coleção Ekklesia' : '';

    return (
        <div
            className="group rounded-2xl border overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-white dark:bg-gray-900 border-gray-200 dark:border-white/10 flex flex-col h-full animate-slide-up"
            style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'both' }}
        >
            <div className="aspect-4/5 bg-gray-200 relative cursor-pointer overflow-hidden">
                <ImageCarousel images={images} productName={product.name} onClick={() => onOpen(product)} />
                {selo && (
                    <div className="absolute top-2 left-2 z-20 pointer-events-none">
                        {/* O texto corre dentro do vidro */}
                        <GlassBadge className="w-36! bg-wine-600! text-mustard-200" dotColor="#E8A23F">{selo}</GlassBadge>
                    </div>
                )}
            </div>

            <div className="p-4 cursor-pointer flex-1 flex flex-col" onClick={() => onOpen(product)}>
                <h3 className="font-bold text-sm uppercase mb-1 leading-tight text-gray-800 dark:text-gray-200 line-clamp-2 group-hover:text-wine-600 transition-colors">{product.name}</h3>

                <div className="mt-auto flex justify-between items-center pt-2">
                    <span className="font-black text-lg text-wine-600 dark:text-wine-400">{formatCurrency(Number(product.price))}</span>
                </div>
            </div>
        </div>
    );
};