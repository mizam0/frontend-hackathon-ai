import type { DocBlock } from "@/data/documents";

function Block({ block }: { block: DocBlock }) {
    switch (block.kind) {
        case "p":
            return <p className="leading-8 text-white/60">{block.text}</p>;
        case "h3":
            return <h3 className="pt-2 text-base font-semibold text-white/90">{block.text}</h3>;
        case "list": {
            const Tag = block.ordered ? "ol" : "ul";
            return (
                <Tag
                    className={`space-y-2 pl-6 leading-7 text-white/60 marker:text-accent ${block.ordered ? "list-decimal" : "list-disc"}`}
                >
                    {block.items.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </Tag>
            );
        }
        case "table":
            return (
                <div className="overflow-x-auto rounded-xl border border-white/10">
                    <table className="w-full min-w-[480px] text-left text-sm">
                        <thead className="bg-white/5 text-white/80">
                            <tr>
                                {block.head.map((h) => (
                                    <th key={h} className="px-4 py-3 font-semibold">
                                        {h}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10 text-white/60">
                            {block.rows.map((row) => (
                                <tr key={row.join("|")}>
                                    {row.map((cell, i) => (
                                        <td key={i} className="px-4 py-3 align-top leading-6">
                                            {cell}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            );
        case "note":
            return (
                <div className="rounded-xl border border-accent/30 bg-accent/5 p-4 leading-7 text-white/70">
                    {block.title && <p className="mb-1 font-semibold text-white">{block.title}</p>}
                    {block.text}
                </div>
            );
    }
}

export function DocBlocks({ blocks }: { blocks: DocBlock[] }) {
    return (
        <div className="mt-4 space-y-4">
            {blocks.map((block, i) => (
                <Block key={i} block={block} />
            ))}
        </div>
    );
}
