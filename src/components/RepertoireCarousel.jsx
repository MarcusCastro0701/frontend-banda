import { useLayoutEffect, useRef } from 'react';
import styled, { keyframes } from 'styled-components';
import { RepertoireLogo } from './RepertoireLogo.jsx';
import { repertoire } from '../content/site.js';

const DURATION_S = 24;

// Animação CSS pura (não JS mexendo em scrollLeft) — roda no compositor, fica
// smooth de verdade independente de quanto DOM tem na página. A lista vem
// duplicada uma vez e a animação anda exatamente metade da largura total:
// como as duas cópias são idênticas, o instante em que ela reinicia (100% ->
// 0%) é visualmente idêntico ao quadro anterior, sem soluço no loop.
export default function RepertoireCarousel({ inView }) {
  const bands = repertoire.bands;
  const loopedBands = [...bands, ...bands];
  const marqueeRef = useRef(null);
  const trackRef = useRef(null);

  // --start-offset desloca o ponto de partida da animação (usado nos dois
  // extremos do keyframe, então a distância percorrida por volta continua
  // sendo exatamente metade da esteira) pra que o meio da primeira volta —
  // não a ponta esquerda — caia no centro da tela antes dela começar a andar.
  useLayoutEffect(() => {
    const marquee = marqueeRef.current;
    const track = trackRef.current;
    if (!marquee || !track) return;

    const centerTrack = () => {
      const trackWidth = track.offsetWidth;
      const start = marquee.clientWidth / 2 - trackWidth / 4;
      track.style.setProperty('--start-offset', `${start}px`);
    };

    centerTrack();
    window.addEventListener('resize', centerTrack);
    return () => window.removeEventListener('resize', centerTrack);
  }, []);

  return (
    <Marquee ref={marqueeRef}>
      <Track ref={trackRef} $running={inView}>
        {loopedBands.map((band, i) => (
          <RepertoireLogo
            key={`${band.name}-${i}`}
            src={band.logo}
            alt={i < bands.length ? band.name : ''}
            aria-hidden={i < bands.length ? undefined : true}
            loading="lazy"
            decoding="async"
          />
        ))}
      </Track>
    </Marquee>
  );
}

const Marquee = styled.div`
  overflow: hidden;
  mask-image: linear-gradient(90deg, transparent 0, black 8%, black 92%, transparent 100%);
  -webkit-mask-image: linear-gradient(90deg, transparent 0, black 8%, black 92%, transparent 100%);
`;

const scroll = keyframes`
  from { transform: translateX(var(--start-offset, 0px)); }
  to   { transform: translateX(calc(var(--start-offset, 0px) - 50%)); }
`;

const Track = styled.div`
  display: flex;
  align-items: center;
  gap: 34px;
  width: max-content;
  padding: 0 24px;
  animation: ${scroll} ${DURATION_S}s linear infinite;
  animation-play-state: ${({ $running }) => ($running ? 'running' : 'paused')};

  ${RepertoireLogo} {
    width: 184px;
    height: 184px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation-play-state: paused;
  }
`;
