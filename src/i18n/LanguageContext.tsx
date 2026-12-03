import type React from 'react';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { en } from './locales/en';
import { es } from './locales/es';

export type Language = 'en' | 'es';

type DeepString<T> = { [K in keyof T]: T[K] extends string ? string : DeepString<T[K]> };
type Dictionary = DeepString<typeof en>;

/** Diccionarios disponibles, indexados por código de idioma. */
const dictionaries: Record<Language, Dictionary> = { en: en as Dictionary, es: es as Dictionary };

const STORAGE_KEY = 'portfolio:lang';

/** Contrato del contexto de idioma expuesto a los componentes. */
interface LanguageContextValue {
    lang: Language;
    setLang: (lang: Language) => void;
    t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

/**
 * Resuelve una clave con notación de puntos contra un diccionario.
 * Devuelve la propia clave cuando no existe, para no romper la interfaz.
 */
function resolve(dict: Dictionary, key: string): string {
    const value = key.split('.').reduce<unknown>((acc, part) => {
        if (acc && typeof acc === 'object' && Object.hasOwn(acc, part)) {
            return (acc as Record<string, unknown>)[part];
        }
        return undefined;
    }, dict);
    return typeof value === 'string' ? value : key;
}

/** Provee el idioma activo, lo persiste en `localStorage` y actualiza `document.lang`. */
export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [lang, setLangState] = useState<Language>(() => {
        try {
            const stored = window.localStorage.getItem(STORAGE_KEY);
            if (stored === 'en' || stored === 'es') return stored;
        } catch {
            // ignore
        }
        return 'en';
    });

    const setLang = useCallback((next: Language) => {
        setLangState(next);
        try {
            window.localStorage.setItem(STORAGE_KEY, next);
        } catch {
            // ignore
        }
    }, []);

    useEffect(() => {
        document.documentElement.lang = lang;
    }, [lang]);

    const value = useMemo<LanguageContextValue>(
        () => ({
            lang,
            setLang,
            t: (key: string) => resolve(dictionaries[lang], key),
        }),
        [lang, setLang]
    );

    return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

/** Hook de acceso al contexto de idioma; falla si falta el proveedor. */
export function useLanguage(): LanguageContextValue {
    const ctx = useContext(LanguageContext);
    if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
    return ctx;
}
