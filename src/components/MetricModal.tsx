// Uso de la animación de carga proviniente de LDRS.
import { Trefoil } from 'ldrs/react';
import { IoClose } from 'react-icons/io5';
import 'ldrs/react/Trefoil.css';
import { useLanguage } from '../i18n';

interface MetricModalProps {
    modalUrl: string;
    imgLoaded: boolean;
    handleCloseModal: () => void;
    setImgLoaded: (loaded: boolean) => void;
}

/** Modal con la imagen ampliada de una métrica de GitHub. */
export function MetricModal({
    modalUrl,
    imgLoaded,
    handleCloseModal,
    setImgLoaded,
}: MetricModalProps) {
    const { lang } = useLanguage();
    return (
        <div
            className="metric-modal"
            onClick={(e) => e.stopPropagation()}
            onKeyUp={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
        >
            <button className="metric-modal-close" onClick={handleCloseModal} type="button">
                <IoClose size={20} />
            </button>
            {!imgLoaded && (
                <div className="metric-modal-loader">
                    <Trefoil
                        size="50"
                        stroke="5"
                        strokeLength="0.15"
                        bgOpacity="0.1"
                        speed="1.4"
                        color="var(--vegas-gold)"
                    />
                </div>
            )}
            <img
                className={`metric-modal-img${imgLoaded ? ' show' : ''}`}
                src={modalUrl}
                alt={lang === 'en' ? 'Metric' : 'Métrica'}
                style={{ display: imgLoaded ? 'block' : 'none' }}
                onLoad={() => setImgLoaded(true)}
            />
        </div>
    );
}
