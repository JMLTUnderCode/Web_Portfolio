import { useEffect } from 'react';

/** Lleva el scroll al inicio cada vez que cambia la ruta. */
const ScrollToTop = () => {
    useEffect(() => {
        window.scrollTo({ top: 0 });
    }, []);

    return null;
};

export default ScrollToTop;
