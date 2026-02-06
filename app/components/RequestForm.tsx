"use client";

import { useState } from "react";
import axios from "axios";

export default function RequestForm() {
    const [url, setUrl] = useState("");
    const [method, setMethod] = useState("GET");
    const [body, setBody] = useState("");
    const [response, setResponse] = useState("");
    const [error, setError] = useState("");

    const sendRequest = async () => {
        setError("");
        setResponse("");

        try {
            const res = await axios.post("/api/send-request", {
                method,
                url,
                body:
                    (method === "POST" || method === "PUT" || method === "DELETE") && body
                        ? JSON.parse(body)
                        : {},
            });
            setResponse(JSON.stringify(res.data, null, 2));
        } catch (err: unknown) {
            const message = axios.isAxiosError(err)
                ? err.response?.data?.error || err.message
                : err instanceof Error
                    ? err.message
                    : "Unknown error";
            setError(message);
        }
    };

    return (
        <div className="flex flex-col gap-3.75">
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <select
                    value={method}
                    onChange={(e) => setMethod(e.target.value)}
                    className="w-full rounded border border-(--color-input-border) bg-(--color-input-bg) px-2.5 py-2 text-[14px] text-(--color-text) transition hover:border-(--color-accent) focus:border-(--color-accent) focus:outline-none focus:shadow-[0_0_0_3px_rgba(255,108,55,0.25)] sm:w-[110px]"
                >
                    <option>GET</option>
                    <option>POST</option>
                    <option>PUT</option>
                    <option>DELETE</option>
                </select>
                <input
                    placeholder="Enter request URL"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className="w-full flex-1 rounded border border-(--color-input-border) bg-(--color-input-bg) px-2.5 py-2 text-[14px] text-(--color-text) transition hover:border-(--color-accent) focus:border-(--color-accent) focus:outline-none focus:shadow-[0_0_0_3px_rgba(255,108,55,0.25)]"
                />
                <button
                    onClick={sendRequest}
                    className="w-full rounded bg-(--color-accent) px-2.5 py-2 text-[14px] text-white hover:bg-(--color-accent-hover) disabled:cursor-not-allowed disabled:bg-(--color-button-disabled) sm:w-[90px]"
                >
                    Send
                </button>
            </div>
            {(method === "POST" || method === "PUT" || method === "DELETE") && (
                <textarea
                    placeholder="Request Body (JSON)"
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    className="min-h-30 w-full rounded border border-(--color-input-border) bg-(--color-input-bg) px-2.5 py-2 text-[14px] font-mono text-(--color-text) transition hover:border-(--color-accent) focus:border-(--color-accent) focus:outline-none focus:shadow-[0_0_0_3px_rgba(255,108,55,0.25)]"
                />
            )}

            {error && (
                <div className="rounded border border-(--color-error-border) bg-(--color-error-bg) p-3 text-[14px] text-(--color-error-text)">
                    {error}
                </div>
            )}
            {response && (
                <pre
                    className={`max-h-100 overflow-auto rounded border border-(--color-border) bg-(--color-code-bg) p-3.75 text-[13px] ${
                        method === "GET" ? "text-(--color-success)" : "text-(--color-muted)"
                    }`}
                >
                    {response}
                </pre>
            )}
        </div>
    );
}