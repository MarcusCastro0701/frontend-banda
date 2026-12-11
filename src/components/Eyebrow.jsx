import styled from 'styled-components';
import Pick from './Pick.jsx';

export default function Eyebrow({ children }) {
  return (
    <Row>
      <StyledPick />
      <span>{children}</span>
    </Row>
  );
}

const Row = styled.p`
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 1rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 20px;

  @media (min-width: 768px) {
    font-size: 1.15rem;
    gap: 10px;
  }
`;

const StyledPick = styled(Pick)`
  width: 15px;
  height: 15px;
  color: var(--accent);
  flex-shrink: 0;

  @media (min-width: 768px) {
    width: 17px;
    height: 17px;
  }
`;
