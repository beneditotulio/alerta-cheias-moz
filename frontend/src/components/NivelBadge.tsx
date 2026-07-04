import type { NivelAlerta } from '../types';
import { CORES_ALERTA, LABELS_NIVEL } from '../utils/helpers';

interface Props {
  nivel: NivelAlerta;
  className?: string;
}

export default function NivelBadge({ nivel, className = '' }: Props) {
  return (
    <span className={`badge-nivel ${CORES_ALERTA[nivel]} ${className}`}>
      {LABELS_NIVEL[nivel]}
    </span>
  );
}
