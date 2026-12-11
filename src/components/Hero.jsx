import { useEffect, useState } from 'react';
import styled, { css, keyframes } from 'styled-components';
import Pick from './Pick.jsx';
import { ChevronDownIcon } from './Icons.jsx';
import useParallax from '../hooks/useParallax.js';
import { band, hero } from '../content/site.js';

// Quanto a seta desce ALÉM do ponto onde a seção "Sobre" pararia normalmente
// (o padrão de todo link #âncora do site, definido pelo scroll-margin-top
// global em GlobalStyle.js). Aumenta esse número pra rolar mais, diminui (ou
// zera) pra voltar ao comportamento padrão.
const SCROLL_CUE_EXTRA = 90;

// Recriação em SVG/CSS do logo (palheta + brilho dourado no wordmark) descrito
// no briefing. Se um arquivo de logo definitivo existir, este lockup pode ser
// trocado por uma <img> sem alterar o resto do Hero.
export default function Hero() {
  const [ready, setReady] = useState(false);
  const parallaxRef = useParallax(0.08);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  const handleScrollCueClick = (e) => {
    const target = document.getElementById('sobre');
    if (!target) return;
    e.preventDefault();

    const marginTop = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    const top = target.getBoundingClientRect().top + window.scrollY - marginTop + SCROLL_CUE_EXTRA;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <Section id="topo">
      <BgWrap ref={parallaxRef} $ready={ready}>
        <picture>
          <source media="(min-width: 768px)" srcSet={hero.bgDesktop} />
          <BgImg src={hero.bgMobile} alt="" loading="eager" fetchpriority="high" />
        </picture>
      </BgWrap>
      <Overlay />
      <Vignette />

      <Content>
        {/* <Mark $ready={ready}>
          <StyledPick />
        </Mark> */}

        <Name $ready={ready}>{band.name}</Name>

        <Tagline $ready={ready}>Rock sem prazo de validade</Tagline>
      </Content>

      <ScrollCue
        href="#sobre"
        onClick={handleScrollCueClick}
        $ready={ready}
        aria-label="Rolar para a próxima seção"
      >
        <ChevronDownIcon />
      </ScrollCue>
    </Section>
  );
}

const glowIn = keyframes`
  from { opacity: 0; transform: scale(0.88); filter: drop-shadow(0 0 0 rgba(150, 137, 109, 0)); }
  to   { opacity: 1; transform: scale(1); filter: drop-shadow(0 0 22px rgba(150, 137, 109, 0.45)); }
`;

const ember = keyframes`
  0%, 100% { filter: drop-shadow(0 0 18px rgba(150, 137, 109, 0.35)); }
  50%      { filter: drop-shadow(0 0 28px rgba(150, 137, 109, 0.55)); }
`;

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(18px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const reduceMotion = css`
  @media (prefers-reduced-motion: reduce) {
    opacity: 1;
    animation: none;
  }
`;

const Section = styled.section`
  position: relative;
  min-height: 100svh;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: var(--black);
`;

const kenBurns = keyframes`
  from { transform: scale(1); }
  to   { transform: scale(1.03); }
`;

const BgWrap = styled.div`
  position: absolute;
  inset: -6% 0;
  height: 112%;
  overflow: hidden;
  opacity: ${({ $ready }) => ($ready ? 1 : 0)};
  transition: opacity 1.2s ease;
  will-change: transform;
`;

const BgImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 0%;
  animation: ${kenBurns} 24s ease-in-out infinite alternate;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Overlay = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.82));
`;

const Vignette = styled.div`
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse 60% 50% at 50% 38%, rgba(150, 137, 109, 0.14), transparent 70%);
`;

const Content = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 0 24px;
  /* No mobile o retrato de fundo é mais fechado — o nome+tagline centralizados
     acabam cobrindo o rosto de dois integrantes. Desce um pouco do centro
     só aqui, o suficiente pra sair de cima dos rostos. */
  transform: translateY(130px);

  @media (min-width: 768px) {
    transform: none;
  }
`;

const Mark = styled.div`
  opacity: 0;
  ${({ $ready }) =>
    $ready &&
    css`
      animation: ${glowIn} 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards,
        ${ember} 4.5s ease-in-out 1.2s infinite;
    `}
  ${reduceMotion}
`;

const StyledPick = styled(Pick)`
  width: 64px;
  height: 64px;
  color: var(--accent);
  margin-bottom: 28px;

  @media (min-width: 480px) {
    width: 76px;
    height: 76px;
  }
`;

const Name = styled.h1`
  font-family: var(--font-display);
  font-weight: 700;
  text-transform: uppercase;
  font-size: clamp(2.6rem, 13vw, 5rem);
  line-height: 0.98;
  letter-spacing: 0.01em;
  color: var(--text-primary);
  text-shadow: 0 0 34px rgba(150, 137, 109, 0.35);
  margin-bottom: 20px;
  opacity: 0;
  ${({ $ready }) => $ready && css`animation: ${fadeUp} 0.8s ease 180ms forwards;`}
  ${reduceMotion}
`;

const Tagline = styled.p`
  font-family: var(--font-display);
  font-weight: 500;
  text-transform: uppercase;
  font-size: clamp(0.8rem, 2.4vw, 1rem);
  letter-spacing: 0.22em;
  color: var(--accent);
  opacity: 0;
  ${({ $ready }) => $ready && css`animation: ${fadeUp} 0.8s ease 360ms forwards;`}
  ${reduceMotion}
`;

const blink = keyframes`
  0%, 100% { opacity: 0.4; }
  50%      { opacity: 1; }
`;

const ScrollCue = styled.a`
  position: absolute;
  bottom: 30px;
  left: 0;
  right: 0;
  margin: 0 auto;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  border: 1px solid var(--accent-hairline);
  background: rgba(150, 137, 109, 0.08);
  color: var(--accent);
  opacity: 0;
  ${({ $ready }) => $ready && css`animation: ${fadeUp} 0.8s ease 700ms forwards;`}
  transition: background 0.2s ease, border-color 0.2s ease;

  svg {
    width: 24px;
    height: 24px;
    animation: ${blink} 2.2s ease-in-out infinite;
  }

  @media (hover: hover) {
    &:hover {
      background: var(--accent);
      border-color: var(--accent);
      color: var(--black);
    }
    &:hover svg {
      animation-play-state: paused;
      opacity: 1;
    }
  }

  ${reduceMotion}
  @media (prefers-reduced-motion: reduce) {
    svg {
      animation: none;
      opacity: 0.85;
    }
  }
`;
