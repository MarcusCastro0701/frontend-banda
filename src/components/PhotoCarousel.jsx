import { useCallback, useEffect, useRef, useState } from 'react';
import styled, { css, keyframes } from 'styled-components';
import LazyImage from './LazyImage.jsx';
import { ArrowIcon, InstagramIcon } from './Icons.jsx';
import cornerCut from '../styles/cornerCut.js';
import useInView from '../hooks/useInView.js';

const STEP_MS = 2700;
const RESUME_DELAY_MS = 1300;
const HOVER_QUERY = '(hover: hover) and (pointer: fine)';

export default function PhotoCarousel({ photos }) {
  // O autoplay só liga na primeira vez que o carrossel entra na tela — assim
  // quem chega na seção sempre vê o Fernando (índice 0) primeiro, em vez de
  // encontrar o carrossel "já avançado" sozinho no fundo da página.
  const [wrapRef, inView] = useInView(0.3);
  const trackRef = useRef(null);
  const slideRefs = useRef([]);
  const resumeTimeoutRef = useRef(null);
  const indexRef = useRef(0);
  // true enquanto o scroll em andamento fomos nós que disparamos (autoplay,
  // setas, foco por toque) — nesse caso o índice já foi setado direto, junto
  // com o scrollTo, então os eventos de 'scroll' que a própria animação gera
  // no meio do caminho devem ser ignorados pro recálculo do índice (senão eles
  // competem com o valor que já setamos e o destaque some/volta sozinho).
  // Vira false assim que o usuário efetivamente toca/arrasta o carrossel.
  const programmaticRef = useRef(false);

  // `index` é a única fonte de verdade pro destaque (cor + overlay). O autoplay
  // e o scroll são disparados juntos, no mesmo tick — nenhum dos dois deriva do
  // outro (evita o dessincrono de ler o índice a partir da posição de scroll
  // enquanto a animação de scroll ainda está em andamento).
  const [index, setIndex] = useState(0);
  const [hoverIndex, setHoverIndex] = useState(null);
  const [paused, setPaused] = useState(false);

  const scrollToIndex = useCallback((i, behavior = 'smooth') => {
    const el = trackRef.current;
    const slide = slideRefs.current[i];
    if (!el || !slide) return;
    programmaticRef.current = true;
    el.scrollTo({ left: slide.offsetLeft - el.offsetLeft, behavior });
  }, []);

  const scheduleResume = useCallback(() => {
    clearTimeout(resumeTimeoutRef.current);
    resumeTimeoutRef.current = setTimeout(() => setPaused(false), RESUME_DELAY_MS);
  }, []);

  // Scroll genuíno do usuário (arraste/swipe) ressincroniza o índice a partir
  // da posição real de scroll. A pausa também só é decidida por eventos
  // genuínos de input (toque/roda) — nunca por uma janela de tempo, porque no
  // mobile o assentamento do scroll-snap pode ultrapassar qualquer janela fixa.
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    let ticking = false;
    const computeFromScroll = () => {
      let closest = 0;
      let closestDist = Infinity;
      slideRefs.current.forEach((slide, i) => {
        if (!slide) return;
        const dist = Math.abs(slide.offsetLeft - el.offsetLeft - el.scrollLeft);
        if (dist < closestDist) {
          closestDist = dist;
          closest = i;
        }
      });
      return closest;
    };

    const onScroll = () => {
      if (programmaticRef.current) return;
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          setIndex(computeFromScroll());
          ticking = false;
        });
      }
    };

    const onInteractStart = () => {
      programmaticRef.current = false;
      clearTimeout(resumeTimeoutRef.current);
      setPaused(true);
    };

    const onInteractEnd = () => {
      scheduleResume();
    };

    const onWheel = () => {
      setPaused(true);
      scheduleResume();
    };

    el.addEventListener('scroll', onScroll, { passive: true });
    el.addEventListener('pointerdown', onInteractStart);
    el.addEventListener('touchstart', onInteractStart, { passive: true });
    el.addEventListener('pointerup', onInteractEnd);
    el.addEventListener('touchend', onInteractEnd, { passive: true });
    el.addEventListener('wheel', onWheel, { passive: true });

    return () => {
      el.removeEventListener('scroll', onScroll);
      el.removeEventListener('pointerdown', onInteractStart);
      el.removeEventListener('touchstart', onInteractStart);
      el.removeEventListener('pointerup', onInteractEnd);
      el.removeEventListener('touchend', onInteractEnd);
      el.removeEventListener('wheel', onWheel);
      clearTimeout(resumeTimeoutRef.current);
    };
  }, [scheduleResume]);

  // Autoplay: um avanço por membro (0→1→2→3→4→reseta pro 0), igual no mobile e
  // no desktop. A cada tick do mesmo timer, o destaque e o scroll são
  // configurados lado a lado — mesmo timing, sem um depender do outro.
  useEffect(() => {
    indexRef.current = index;
  }, [index]);

  useEffect(() => {
    if (paused || !inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const id = setInterval(() => {
      const next = (indexRef.current + 1) % photos.length;
      setIndex(next);
      scrollToIndex(next);
    }, STEP_MS);

    return () => clearInterval(id);
  }, [paused, inView, photos.length, scrollToIndex]);

  const handleMouseEnter = (i) => {
    if (!window.matchMedia(HOVER_QUERY).matches) return;
    setHoverIndex(i);
    setPaused(true);
    // Agenda uma retomada de qualquer forma: se o mouse ficar parado sobre um
    // card depois de um scroll com a roda/trackpad (comum no desktop), o
    // mouseleave pode nunca disparar — sem isso, o autoplay travava pra sempre.
    scheduleResume();
  };

  const handleMouseLeave = () => {
    if (!window.matchMedia(HOVER_QUERY).matches) return;
    clearTimeout(resumeTimeoutRef.current);
    setHoverIndex(null);
    setPaused(false);
  };

  const handleClick = (e, i) => {
    const supportsHover = window.matchMedia(HOVER_QUERY).matches;
    if (!supportsHover && i !== index) {
      // primeiro toque foca a foto em vez de já navegar — igual ao hover no desktop
      e.preventDefault();
      setPaused(true);
      setIndex(i);
      scrollToIndex(i);
      scheduleResume();
    }
  };

  const handleNavClick = (i) => {
    setPaused(true);
    setIndex(i);
    scrollToIndex(i);
    scheduleResume();
  };

  const displayIndex = hoverIndex ?? index;

  return (
    <Wrap ref={wrapRef}>
      <Track ref={trackRef}>
        {photos.map((photo, i) => {
          const active = displayIndex === i;
          return (
            <Slide
              key={photo.name}
              ref={(el) => {
                slideRefs.current[i] = el;
              }}
              href={photo.instagram}
              target="_blank"
              rel="noopener noreferrer"
              $active={active}
              onMouseEnter={() => handleMouseEnter(i)}
              onMouseLeave={handleMouseLeave}
              onClick={(e) => handleClick(e, i)}
              aria-label={`Instagram de ${photo.name}`}
            >
              <Photo $active={active}>
                <LazyImage src={photo.src} alt={photo.alt} />
              </Photo>
              <Scrim $active={active} />
              <Overlay $active={active}>
                <MemberName>{photo.name}</MemberName>
                <Handle>
                  <InstagramIconStyled />
                  {photo.handle}
                </Handle>
              </Overlay>
              <ProgressTrack>
                <ProgressFill $running={active && !paused && inView} />
              </ProgressTrack>
            </Slide>
          );
        })}
      </Track>

      <NavButton
        type="button"
        $dir="prev"
        onClick={() => handleNavClick(Math.max(index - 1, 0))}
        aria-label="Foto anterior"
      >
        <ArrowIcon style={{ transform: 'rotate(180deg)' }} />
      </NavButton>
      <NavButton
        type="button"
        $dir="next"
        onClick={() => handleNavClick(Math.min(index + 1, photos.length - 1))}
        aria-label="Próxima foto"
      >
        <ArrowIcon />
      </NavButton>
    </Wrap>
  );
}

const Wrap = styled.div`
  position: relative;
  margin-bottom: 18px;
`;

const Track = styled.div`
  display: flex;
  gap: 14px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  padding-bottom: 2px;

  &::-webkit-scrollbar {
    display: none;
  }
`;

const Slide = styled.a`
  position: relative;
  flex: 0 0 auto;
  width: 62%;
  max-width: 260px;
  aspect-ratio: 3 / 4;
  scroll-snap-align: start;
  clip-path: ${cornerCut};
  background: var(--surface);
  cursor: pointer;
  display: block;

  @media (min-width: 640px) {
    width: 26%;
  }
`;

const Photo = styled.div`
  position: absolute;
  inset: 0;
  filter: grayscale(85%);
  transition: filter 0.4s ease;

  ${({ $active }) =>
    $active &&
    css`
      filter: grayscale(0%);
    `}
`;

const Scrim = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0) 45%, rgba(0, 0, 0, 0.88) 100%);
  opacity: ${({ $active }) => ($active ? 1 : 0)};
  transition: opacity 0.4s ease;
`;

const Overlay = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  opacity: ${({ $active }) => ($active ? 1 : 0)};
  transform: translateY(${({ $active }) => ($active ? '0' : '8px')});
  transition: opacity 0.35s ease, transform 0.35s ease;
`;

const fillBar = keyframes`
  from { width: 0%; }
  to   { width: 100%; }
`;

const ProgressTrack = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 3px;
  background: rgba(255, 255, 255, 0.16);
`;

const ProgressFill = styled.div`
  height: 100%;
  width: 0%;
  background: var(--accent);

  ${({ $running }) =>
    $running &&
    css`
      animation: ${fillBar} ${STEP_MS}ms linear forwards;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    width: ${({ $running }) => ($running ? '100%' : '0%')};
  }
`;

const MemberName = styled.span`
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 1rem;
  color: var(--text-primary);
`;

const Handle = styled.span`
  display: flex;
  align-items: center;
  gap: 6px;
  font-weight: 300;
  font-size: 0.8rem;
  color: var(--accent);
`;

const InstagramIconStyled = styled(InstagramIcon)`
  width: 13px;
  height: 13px;
  flex-shrink: 0;
`;

const NavButton = styled.button`
  display: none;

  @media (min-width: 860px) {
    display: flex;
    align-items: center;
    justify-content: center;
    position: absolute;
    top: 50%;
    ${({ $dir }) => ($dir === 'prev' ? 'left: -18px;' : 'right: -18px;')}
    transform: translateY(-50%);
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.7);
    border: 1px solid var(--hairline);
    color: var(--text-secondary);
    backdrop-filter: blur(6px);
    transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease;

    svg {
      width: 16px;
      height: 16px;
    }

    &:hover {
      background: var(--accent);
      border-color: var(--accent);
      color: var(--black);
    }
  }
`;
