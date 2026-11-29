import styles from './SocialMediaContainer.module.css'

interface SocialMediaContainerPR {
    icon: string,
    url: string
}   

export default function SocialMediaContainer({ icon, url }: SocialMediaContainerPR) {
    
    function handleLink() { window.open(url) }
    
    return (
        <div className={styles.smc_main} onClick={() => handleLink()}>
            <img src={icon} alt="icon" />
        </div>
    )
}