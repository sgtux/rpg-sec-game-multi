import { OUTFIT_IDS, type OutfitId } from '@/domain/entities/World';
import { usePortraits } from '../hooks/usePortraits';

const LABELS: Record<OutfitId, string> = {
  capuz: 'Capuz', jaqueta: 'Jaqueta', social: 'Social', colete: 'Colete', moletom: 'Moletom', terno: 'Terno',
};

export function OutfitPicker({ value, onChange }: { value: OutfitId; onChange: (outfit: OutfitId) => void }) {
  const portraits = usePortraits();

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
