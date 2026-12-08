import type { UseFormRegisterReturn } from 'react-hook-form'

// Champ piège invisible pour les humains : les bots le remplissent, ce qui permet
// d'ignorer leur envoi. Masqué hors écran (et non en display:none, que certains bots repèrent).
const Honeypot = ({ registration }: { registration: UseFormRegisterReturn }) => (
  <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', top: 'auto', width: 1, height: 1, overflow: 'hidden' }}>
    <label>
      Ne pas remplir ce champ
      <input type="text" tabIndex={-1} autoComplete="off" {...registration} />
    </label>
  </div>
)

export default Honeypot
