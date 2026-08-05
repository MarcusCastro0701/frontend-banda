import { useEffect, useRef, useState } from 'react';
import styled, { css, keyframes } from 'styled-components';

export default function LazyImage({ src, alt, className, objectPosition = '50% 50%' }) {
  const imgRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  // Se a imagem já veio do cache do navegador, ela pode terminar de carregar
  // antes do React grudar o listener de onLoad — nesse caso o evento nunca
  // dispara e ela fica escondida atrás do shimmer pra sempre. Checar
  // `.complete` no mount cobre esse caso.
  useEffect(() => {
    if (imgRef.current?.complete) {
      setLoaded(true);
    }
  }, [src]);

  return (
    <Wrap className={className}>
      <Shimmer $loaded={loaded} />
      <Img
        ref={imgRef}
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        $loaded={loaded}
        $objectPosition={objectPosition}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
      />
    </Wrap>
  );
}

const shimmer = keyframes`
  0%   { background-position: -200% 0; }
  100% { background-position: 200% 0; }
`;

const Wrap = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
`;

const Shimmer = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(100deg, var(--surface) 40%, var(--surface-raised) 50%, var(--surface) 60%);
  background-size: 200% 100%;
  animation: ${shimmer} 1.6s ease-in-out infinite;
  opacity: ${({ $loaded }) => ($loaded ? 0 : 1)};
  transition: opacity 0.4s ease;
  pointer-events: none;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Img = styled.img`
  position: relative;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: ${({ $objectPosition }) => $objectPosition};
  opacity: 0;
  transition: opacity 0.5s ease;

  ${({ $loaded }) =>
    $loaded &&
    css`
      opacity: 1;
    `}
`;
