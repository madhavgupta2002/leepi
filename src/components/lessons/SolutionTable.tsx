"use client";

/** Answer / Why / Remember as a small label + text table. */
export function SolutionTable({
    solution,
    t,
}: {
    solution: { answer: string; why: string; remember: string };
    t: (s: string) => string;
}) {
    const rows: [string, string, boolean][] = [
        ["Answer", solution.answer, true],
        ["Why", solution.why, false],
        ["Remember", solution.remember, false],
    ];
    return (
        <table className="w-full table-fixed border-collapse text-sm">
            <tbody className="divide-y divide-border">
                {rows.map(([label, text, strong]) => (
                    <tr key={label} className="align-top">
                        <th
                            scope="row"
                            className="w-20 py-1.5 pr-3 text-left text-xs font-bold uppercase tracking-wide text-accent sm:w-24"
                        >
                            {strong ? `✓ ${label}` : label}
                        </th>
                        <td className={`py-1.5 wrap-break-word ${strong ? "font-semibold" : ""}`}>{t(text)}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
