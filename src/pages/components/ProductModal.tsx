import { useState } from 'react';
import { X, MapPin } from 'lucide-react';
import { formatCurrency } from '../../components/StaffComponents';
import { ImageCarousel } from './ImageCarousel';
import { MOCK_SIZES } from './config';
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog';

export const ProductModal = ({ product: selected, isOpen, onClose, isLightMode }: any) => {
    // Guarda o último produto para ele continuar na tela durante a animação de fechar
    const [product, setProduct] = useState<any>(selected);
    if (selected && selected !== product) setProduct(selected);
    if (!product) return null;

    const textMain = isLightMode ? 'text-gray-900' : 'text-white';

    // CORREÇÃO IMAGEM: Adiciona prefixo se não for URL completa
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';
    const fixUrl = (url: string) => {
        if (!url) return '';
        if (url.startsWith('http')) return url;
        const cleanPath = url.startsWith('/') ? url.substring(1) : url;
        return `${API_URL}/uploads/${cleanPath.replace('uploads/', '')}`;
    };

    const rawImages = product.images || (product.imageUrl ? [product.imageUrl] : []);
    const images = rawImages.map(fixUrl);

    return (
        <GlassDialog open={isOpen} onOpenChange={(open) => { if (!open) onClose(); }}>
            <GlassDialogContent
                dim={0.5}
                tint={0.86}
                optics={{ tintColor: isLightMode ? '#FFFBF7' : '#2B1015', borderColor: '#E8A23F', borderAlpha: 0.4 }}
                className={`p-3! gap-0! md:flex-row! w-[min(56rem,calc(100%-2rem))]! ${textMain}`}
            >
                <GlassDialogClose aria-label="Fechar" className="absolute top-6 right-6 z-20 size-10! p-0! bg-black/40! text-white"><X /></GlassDialogClose>
                <div className="w-full md:w-1/2 shrink-0 bg-gray-100 rounded-[26px] overflow-hidden relative h-64 md:h-[28rem]"><ImageCarousel images={images} productName={product.name} className="h-full" /></div>
                <div className="w-full md:w-1/2 p-4 md:p-6 min-h-0 flex flex-col overflow-y-auto">
                    <div className="mb-auto">
                        <GlassDialogTitle className="text-2xl! leading-none! font-black! uppercase mb-1 tracking-tight pr-12">{product.name}</GlassDialogTitle>
                        <div className="flex items-center gap-2 mb-4"><p className={`text-3xl font-black ${isLightMode ? 'text-wine-600' : 'text-mustard-400'}`}>{formatCurrency(Number(product.price))}</p>{product.category === 'LOJA' && <span className="text-[10px] font-bold bg-wine-500/10 text-wine-500 px-2 py-0.5 rounded-sm border border-wine-500/20 uppercase">Oficial</span>}</div>
                        <p className="text-sm opacity-70 mb-6 font-medium leading-relaxed">{product.description || "Produto oficial. Garanta o seu."}</p>
                        {product.category === 'LOJA' && (
                            <div className="mb-8">
                                <span className="text-xs font-bold uppercase opacity-50 block mb-3">Tamanhos disponíveis</span>
                                <div className="flex flex-wrap gap-3">
                                    {MOCK_SIZES.map(size => {
                                        // Pega o estoque dinamicamente: stockP, stockM...
                                        // Se não vier do backend (ex: cache antigo), assume 0 para travar ou 1 para liberar (melhor 0)
                                        const stockKey = `stock${size}` as keyof typeof product;
                                        const currentStock = Number(product[stockKey] || 0);
                                        const outOfStock = currentStock <= 0;

                                        return (
                                            <div
                                                key={size}
                                                className={`w-12 h-14 rounded-xl flex flex-col items-center justify-center border-2 ${outOfStock ? 'opacity-40' : ''} ${isLightMode ? 'border-gray-200 text-gray-600' : 'border-white/10 text-white/70'}`}
                                            >
                                                <span className="text-sm font-bold">{size}</span>
                                                <span className="text-[9px] font-black uppercase opacity-60">
                                                    {outOfStock ? 'ESGOT' : currentStock}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </div>
                    <div className={`mt-6 pt-6 border-t ${isLightMode ? 'border-gray-200' : 'border-white/10'} text-center`}><div className={`p-4 rounded-xl border border-dashed ${isLightMode ? 'bg-gray-100 border-gray-300' : 'bg-white/5 border-white/20'}`}><MapPin className="mx-auto mb-2 opacity-50" size={24} /><p className="text-xs font-bold uppercase opacity-50 mb-1">Disponível no Balcão</p></div></div>
                </div>
            </GlassDialogContent>
        </GlassDialog>
    );
};