import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevelarProps {
    children: ReactNode;
    /** Atraso em ms, para os itens entrarem um depois do outro. */
    atraso?: number;
    className?: string;
}

// Faz o conteúdo surgir quando ele entra na tela (uma vez só). O visual está no index.css.
export const Revelar = ({ children, atraso = 0, className = '' }: RevelarProps) => {
    const ref = useRef<HTMLDivElement>(null);
    const [visivel, setVisivel] = useState(false);

    useEffect(() => {
        if (!ref.current) return;
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            setVisivel(true);
            observer.disconnect();
        }, { threshold: 0.15 });
        observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={ref} className={`revelar ${visivel ? 'revelado' : ''} ${className}`} style={{ transitionDelay: `${atraso}ms` }}>
            {children}
        </div>
    );
};
