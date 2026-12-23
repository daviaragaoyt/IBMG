import React, { useState, useEffect } from 'react';
import { ShoppingBag, ArrowLeft, Filter, Package, Shirt, Snowflake, Sparkles, UtensilsCrossed } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../../services/api';
import { HERO_CONFIG } from '../components/config';
import { ProductCard, ProductSkeleton } from '../components/ProductCard';
import { ProductModal } from '../components/ProductModal';
import { GlassButton, GlassTabs } from '@/components/liquid-glass';
import { GlassSearch } from '@/components/liquid-glass/glass-search';

// Vitrine: só mostra os produtos. A compra é feita no balcão (sem pagamento online).
export const PublicCatalog = ({ type, isLightMode }: any) => {
    const [products, setProducts] = useState<any[]>([]);
    const [viewProduct, setViewProduct] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    const navigate = useNavigate();

    const theme = isLightMode
        ? { bg: '#FBF5EF', text: '#3B1218' }
        : { bg: '#1F0B0E', text: '#FFFFFF' };

    const hero = HERO_CONFIG[type] || HERO_CONFIG.STORE;

    useEffect(() => {
        setLoading(true);
        setSearchTerm('');
        const dbCategory = type === 'STORE' ? 'LOJA' : type;
        api.getProducts(dbCategory).then(data => setProducts(data || [])).catch(() => setProducts([])).finally(() => setLoading(false));
    }, [type]);

    const allProducts = products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
    const colecaoEncheivos = allProducts.filter(p => p.name.toLowerCase().includes('enchei'));
    const otherCollection = allProducts.filter(p => !p.name.toLowerCase().includes('enchei'));

    // Camadas da busca: cada uma vira uma gota de vidro ao lado do campo
    const toLayer = (value: string, label: string, icon: React.ReactNode, list: any[]) => ({
        value, label, icon,
        items: list.map(p => ({
            value: p.id,
            label: p.name,
            description: Number(p.price).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }),
        })),
    });
    const grupoDe = (p: any) => {
        const nome = p.name.toLowerCase();
        if (nome.includes('enchei')) return 'colecao';
        if (type !== 'STORE') return 'outros';
        if (nome.includes('moletom')) return 'moletons';
        if (nome.includes('camis')) return 'camisas';
        return 'outros';
    };
    const doGrupo = (grupo: string) => products.filter(p => grupoDe(p) === grupo);
    const layers = [
        toLayer('colecao', 'Coleção Enchei-vos', <Sparkles />, doGrupo('colecao')),
        toLayer('camisas', 'Camisas', <Shirt />, doGrupo('camisas')),
        toLayer('moletons', 'Moletons', <Snowflake />, doGrupo('moletons')),
        toLayer('outros', type === 'STORE' ? 'Outros' : 'Cardápio', type === 'STORE' ? <Package /> : <UtensilsCrossed />, doGrupo('outros')),
    ].filter(layer => layer.items.length > 0);

    const renderGrid = (list: any[]) => (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 pb-4">
            {list.map((p, idx) => (<ProductCard key={p.id} index={idx} product={p} onOpen={setViewProduct} />))}
        </div>
    );

    return (
        <div className="min-h-screen overflow-x-clip font-sans pb-32 transition-colors duration-500 selection:bg-wine-500 selection:text-white" style={{ background: theme.bg, color: theme.text }}>
            {/* HERO */}
            <div className="relative h-72 w-full overflow-hidden z-0 mb-6 group">
                <div className="absolute inset-0 bg-cover bg-center opacity-60 transition-transform duration-[20s] ease-linear group-hover:scale-110" style={{ backgroundImage: hero.bgPattern ? `url('${hero.bgPattern}')` : undefined }}></div>
                <div className={`absolute inset-0 bg-linear-to-b ${isLightMode ? hero.gradientLight : hero.gradientDark}`}></div>
                <div className="absolute top-6 left-6 right-6 flex justify-between z-50">
                    <GlassButton asChild className="w-10 px-0!">
                        <Link to="/encheivos" aria-label="Voltar" draggable={false}><ArrowLeft /></Link>
                    </GlassButton>
                </div>
                <div className="absolute inset-0 flex flex-col justify-end pb-10 px-6 max-w-7xl mx-auto z-10 animate-fade-in">
                    <div className={`flex items-center gap-3 mb-3 ${isLightMode ? 'opacity-60 text-black' : 'opacity-80 text-white'}`}>{React.cloneElement(hero.icon, { className: isLightMode ? "text-black opacity-40" : "text-white opacity-40" })} <span className="text-xs font-bold uppercase tracking-[0.3em] border-b border-current pb-1">Enchei-vos 2027</span></div>
                    <h1 className="text-5xl md:text-6xl font-black uppercase mb-2 drop-shadow-xl tracking-tighter leading-[0.9]">{hero.title}</h1>
                    <p className={`text-sm md:text-base font-medium max-w-md ${isLightMode ? 'text-gray-700' : 'text-white/80'}`}>{hero.subtitle}</p>
                </div>
            </div>

            {/* CONTENT */}
            <div className="relative z-20 px-4 md:px-6 -mt-8 max-w-7xl mx-auto">
                {/* A classe 'dark' aqui liga as cores escuras só destes componentes de vidro */}
                <div className={`flex flex-col md:flex-row md:items-start gap-4 mb-10 ${isLightMode ? '' : 'dark'}`}>
                    <GlassTabs
                        aria-label="Loja ou cantina"
                        size="lg"
                        value={type}
                        onValueChange={(next: string) => navigate(next === 'STORE' ? '/encheivos/loja' : '/encheivos/gourmet')}
                        options={[
                            { value: 'STORE', label: 'Loja', icon: <ShoppingBag /> },
                            { value: 'CANTINA', label: 'Cantina', icon: <UtensilsCrossed /> },
                        ]}
                        highlightClassName="bg-mustard-300 dark:bg-wine-600"
                        className="self-start shrink-0"
                    />
                    {/* relative z-30: a lista de resultados abre por cima dos produtos */}
                    <div className="relative z-30 w-full md:max-w-xl h-12">
                        <GlassSearch
                            key={type}
                            label="Buscar produto"
                            placeholder="O que você procura hoje?"
                            empty="Nenhum produto encontrado"
                            layersAfter={700}
                            layers={layers}
                            onQueryChange={setSearchTerm}
                            onAction={item => setViewProduct(products.find(p => p.id === item.value))}
                            optics={{ tintColor: isLightMode ? '#FFFBF7' : '#3A141B' }}
                            className="w-full"
                        />
                    </div>
                </div>

                {loading ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">{[1, 2, 3, 4].map(n => <ProductSkeleton key={n} />)}</div>
                ) : (
                    <>
                        {colecaoEncheivos.length > 0 && (<div className="mb-12 animate-fade-in"><div className="flex items-center gap-2 mb-5 pl-1"><div className="bg-wine-600 text-white p-1.5 rounded-lg shadow-lg shadow-wine-500/30"><Sparkles size={16} fill="currentColor" /></div><h3 className="font-black text-xl uppercase tracking-wider">Coleção Enchei-vos</h3></div>{renderGrid(colecaoEncheivos)}</div>)}
                        {otherCollection.length > 0 && (<div className="animate-fade-in"><div className="flex items-center gap-2 mb-5 pl-1 opacity-70"><Filter size={18} /><h3 className="font-bold text-sm uppercase tracking-wider">Todos os Produtos</h3></div>{renderGrid(otherCollection)}</div>)}
                        {allProducts.length === 0 && (<div className="text-center py-20 opacity-50 animate-fade-in flex flex-col items-center"><div className="w-20 h-20 bg-gray-500/10 rounded-full flex items-center justify-center mb-4"><ShoppingBag size={32} /></div><p className="font-bold text-lg">Nenhum produto encontrado.</p><p className="text-sm opacity-70">Tente buscar por outro termo.</p></div>)}
                    </>
                )}
            </div>

            <ProductModal product={viewProduct} isOpen={!!viewProduct} onClose={() => setViewProduct(null)} isLightMode={isLightMode} />
        </div>
    );
};