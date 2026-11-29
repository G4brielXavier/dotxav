import styles from './ProfileInfo.module.css'

export default function ProfileInfo() {

    function getYears()
    {
        return 2026 - 2006
    }

    const pro_infos = [
        "Developer",
        "Worldbuilder",
        "Artist",
        "Writter"
    ]

    return (
        <div className={styles.pi_main}>
            <h1 className={styles.age}>{getYears()}y</h1>
            <div className={styles.pro_info}>
                {pro_infos.map((it, idx) => (
                    <p key={idx}>{it}</p>
                ))}
            </div>
        </div>
    )
}