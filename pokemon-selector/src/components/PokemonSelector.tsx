interface PokemonSelectorProps {
    onSelect: (name: string) => void;
}
const options = ['vulpix', 'abra', 'horsea', 'espeon', 'dratini', 'mew', 'furret', 'gardevoir' ];
export default function PokemonSelector({ onSelect }: PokemonSelectorProps) {
    return (
    <div>
        <label><strong>Pick a Pokemon: </strong></label>
        <select onChange={(e) => onSelect(e.target.value)} defaultValue="">
        <option value="" disabled> -- Select --</option>
        {options.map(name => (
        <option key={name} value={name}>{name}</option>
        ))}
        </select>
    </div>
    );
}