// Corte diagonal no canto inferior-direito — ecoa a ponta da palheta (ver Pick.jsx)
// e é reaproveitado em todo card fotográfico do site para manter um motivo consistente.
const cornerCut = `polygon(0 0, 100% 0, 100% calc(100% - 22px), calc(100% - 22px) 100%, 0 100%)`;

export default cornerCut;
