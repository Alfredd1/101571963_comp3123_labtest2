

export default function DateButton({ date, min, max, unit, onSelect, selected }) {
    return (
        <button
            onClick={onSelect}
            className={`text-white rounded-xl p-2 ${selected ? "bg-white/20" : ""}`}
        >
            <p>{date.toLocaleDateString("en-US", { weekday: "short" })}</p>
            <p className="text-xl">{min}{unit}</p>
        </button>
    );
}