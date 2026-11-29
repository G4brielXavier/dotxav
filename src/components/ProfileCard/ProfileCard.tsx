
import styles from './ProfileCard.module.css'

export default function ProfileCard() {
    return (
        <div className={styles.pc_main}>
            
            <div className={styles.status_web}>
                <div className={styles.dot_green}>-</div>
                <p>v0.1.0</p>
                <p>-</p>
                <p>434 444 333</p>
                <p>-</p>
                <p>Jesus Is King</p>
            </div>

            <div className={styles.info}>
                <div className={styles.info_name}>
                    <p>I'm</p>
                    <h2>Gabriel Xavier</h2>
                </div>
            </div>

        </div>
    )
}