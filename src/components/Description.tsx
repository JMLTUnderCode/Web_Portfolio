import FadeInUpOnScroll from '../components/animation/FadeInUpOnScroll';
import SlideInRightOnScroll from '../components/animation/SlideInRightOnScroll';

import { ABOUTME } from '../data/aboutme';

export function Description() {
    return (
        <>
            <header>
                <SlideInRightOnScroll>
                    <h2 className="h2 article-title">Sobre mí</h2>
                </SlideInRightOnScroll>
            </header>

            <section className="about-text">
                {ABOUTME.map((text) => (
                    <FadeInUpOnScroll key={text}>
                        <p key={text}>{text}</p>
                    </FadeInUpOnScroll>
                ))}
            </section>
        </>
    );
}
