import type React from 'react';
import { useEffect, useRef, useState } from 'react';

interface BackOutDownProps {
    children: React.ReactNode;
    className?: string;
}

/** Anima a sus hijos con `backOutDown` cuando entran en el viewport. */
const BackOutDown: React.FC<BackOutDownProps> = ({ children, className = '' }) => {
    const ref = useRef<HTMLDivElement>(null);
    const [hasAnimated, setHasAnimated] = useState(false);

    useEffect(() => {
        const node = ref.current;
        if (!node) return;

        const observer = new window.IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasAnimated) {
                    setHasAnimated(true);
                }
            },
            { threshold: 0.1 }
        );

        observer.observe(node);

        return () => observer.disconnect();
    }, [hasAnimated]);

    return (
        <div
            ref={ref}
            className={`${className} animated-on-scroll ${hasAnimated ? 'animate__animated animate__backOutDown' : ''}`}
        >
            {children}
        </div>
    );
};

export default BackOutDown;
