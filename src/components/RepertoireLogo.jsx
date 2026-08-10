import styled from 'styled-components';

// A logo inteira, como veio — sem moldura, sem placa de fundo. Só um
// quadrado de tamanho fixo, cantos arredondados, e um leve zoom no hover.
export const RepertoireLogo = styled.img`
  display: block;
  object-fit: cover;
  border-radius: 20px;
  flex-shrink: 0;
  transition: transform 0.3s ease;

  @media (hover: hover) {
    &:hover {
      transform: scale(1.08);
    }
  }
`;
