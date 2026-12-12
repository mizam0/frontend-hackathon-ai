export default function CountHint({ value, min = 0, max }: { value: string; min?: number; max: number }) {
    const len = value.trim().length;
    const short = min > 0 && len > 0 && len < min;

    return (
        <p className={`mt-1.5 text-right text-xs ${short ? "text-warning" : "text-white/30"}`}>
            {short && `Ещё хотя бы ${min - len} симв. · `}
            {value.length} / {max}
        </p>
    );
}
