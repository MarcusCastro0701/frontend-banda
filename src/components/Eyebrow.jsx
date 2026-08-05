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
  font-size: 0.78rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 18px;
`;

const StyledPick = styled(Pick)`
  width: 12px;
  height: 12px;
  color: var(--accent);
  flex-shrink: 0;
`;
