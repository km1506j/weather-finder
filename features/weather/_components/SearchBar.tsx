"use client";

import { useState } from "react";
import styles from "./SearchBar.module.css"

type Props = {
    onSearch: (city: string) => void;
    loading: boolean;
};

export default function SearchBar({ onSearch, loading }: Props) {
    const [city, setCity] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!city.trim()) return;
        onSearch(city.trim());
    };


    return (
        <form className={styles.searchBar} onSubmit={handleSubmit}>
            <input
                className={styles.input}
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="都市名を入力（例: 東京）"
                disabled={loading}
            />

            <button
                type="submit"
                className={styles.button}
                disabled={loading}
            >
                検索
            </button>
        </form>
    );
}
