import styles from './Banner.module.css';
import bannerImage from '../../assets/banner-ragnarok-origin-classic.jfif';
export function Banner() {
    return (
        <section className={styles['banner-container']}>
            <div className={styles['banner-info']}>
                <h1 className={styles['banner-title']}>Share your builds</h1>
                <span className={styles['banner-description']}>Discover and share Ragnarok Origin Classic builds with the community.</span>
            </div>
            <div className={styles['banner-ad']}>
                <img className={styles['banner-image']} src={bannerImage} alt="" />
            </div>
        </section>
    );
}
