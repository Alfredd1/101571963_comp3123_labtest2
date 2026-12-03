import {getWeatherIcon} from "../weather";


export default function DateButton({ date, max, unit, code, onSelect, selected }) {
    const Icon = getWeatherIcon(code);

    return (
        <button
            onClick={onSelect}
            className={`text-white rounded-xl p-2 ${selected ? "bg-white/20" : ""}`}
        >
            <p>{date.toLocaleDateString("en-US", { weekday: "short" })}</p>
            <Icon className="text-4xl mx-auto" />
            <p className="text-xl">{max}{unit}</p>
        </button>
    );
}