import { useEffect, useState } from 'react';
import { OUTFIT_IDS, type OutfitId } from '@/domain/entities/World';

const LABELS: Record<OutfitId, string> = {
  capuz: 'Capuz', jaqueta: 'Jaqueta', social: 'Social', colete: 'Colete', moletom: 'Moletom', terno: 'Terno',
};

export function OutfitPicker({ value, onChange }: { value: OutfitId; onChange: (outfit: OutfitId) => void }) {
  const [portraits, setPortraits] = useState<Partial<Record<OutfitId, string>>>({});

  // O 3D é baixado à parte. Sem ele, a escolha continua funcionando pelo nome.
  useEffect(() => {
    let active = true;
    import('../world/portraits')
      .then(({ drawPortraits }) => drawPortraits())
      .then((pictures) => active && setPortraits(pictures))
      .catch((error: unknown) => console.warn('Sem retratos das aparências:', error));
    return () => {
      active = false;
    };
  }, []);

  return (
    <fieldset className="origins outfits">
      <legend>Aparência</legend>
      {OUTFIT_IDS.map((id) => (
        <div key={id}>
          <input type="radio" name="outfit" id={`outfit-${id}`} checked={value === id} onChange={() => onChange(id)} />
          <label htmlFor={`outfit-${id}`}><span className="portrait">{portraits[id] && <img src={portraits[id]} alt="" />}</span><b>{LABELS[id]}</b></label>
        </div>
      ))}
    </fieldset>
  );
}
