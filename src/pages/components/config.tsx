import { Shirt, UtensilsCrossed } from 'lucide-react';

export const HERO_CONFIG: any = {
    STORE: {
        title: "Loja Psalms",
        subtitle: "Vista a identidade do Reino.",
        gradientDark: "from-wine-800 via-[#1F0B0E] to-[#1F0B0E]",
        gradientLight: "from-wine-700 via-cream-100 to-cream-100",
        icon: <Shirt size={48} className="opacity-30" />,
        bgPattern: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1500&q=80"
    },
    CANTINA: {
        title: "Cantina",
        subtitle: "Veja o cardápio e peça no balcão.",
        gradientDark: "from-wine-800 via-[#1F0B0E] to-[#1F0B0E]",
        gradientLight: "from-mustard-500 via-cream-100 to-cream-100",
        icon: <UtensilsCrossed size={48} className="opacity-30" />,
        bgPattern: ""
    }
};

export const MOCK_SIZES = ['P', 'M', 'G', 'GG', 'XG'];
