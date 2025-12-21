import styles from "./index.module.css"

export default function Header() {
    return (
        <header className={styles.header}>
            <h1 className={styles.title}>Weather Finder</h1>
            <p className={styles.subtitle}>simple weather search app</p>
        </header>
    );
}