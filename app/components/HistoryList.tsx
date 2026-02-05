"use client";

import { useEffect, useState } from "react";
import axios from "axios";

type HistoryItem = {
    id: number;
    method: string;
    url: string;
};

export default function HistoryList() {
    const [history, setHistory] = useState<HistoryItem[]>([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
        const fetchHistory = async () => {
            const res = await axios.get(`http://localhost:3000/api/history?page=${page}`);
            setHistory(res.data.history);
            setTotalPages(res.data.totalPages);
        };

        fetchHistory().catch(() => {
            setHistory([]);
            setTotalPages(1);
        });
    }, [page]);

    return (
        <div className="flex flex-col gap-2.5">
            <div className="flex flex-col gap-2.5">
                {history.map((h) => (
                    <div
                        className="cursor-pointer rounded border border-(--color-border) bg-(--color-surface) p-2.5 hover:border-(--color-accent)"
                        key={h.id}
                    >
                        <span className="mb-1.25 block text-[14px] font-bold text-(--color-accent)">
                            {h.method}
                        </span>
                        <span className="block break-all text-[12px] text-(--color-muted)">{h.url}</span>
                    </div>
                ))}
            </div>
            <div className="mt-3.75 flex items-center justify-center gap-2.5">
                <button
                    onClick={() => setPage(page - 1)}
                    disabled={page === 1}
                    className="rounded border border-(--color-input-border) bg-(--color-accent) px-3.75 py-2 text-[13px] text-white hover:bg-(--color-accent-hover) disabled:cursor-not-allowed disabled:bg-(--color-button-disabled)"
                >
                    Prev
                </button>
                <span className="text-[13px] text-(--color-muted)">Page {page} of {totalPages}</span>
                <button
                    onClick={() => setPage(page + 1)}
                    disabled={page >= totalPages}
                    className="rounded border border-(--color-input-border) bg-(--color-accent) px-3.75 py-2 text-[13px] text-white hover:bg-(--color-accent-hover) disabled:cursor-not-allowed disabled:bg-(--color-button-disabled)"
                >
                    Next
                </button>
            </div>
        </div>
    );
}