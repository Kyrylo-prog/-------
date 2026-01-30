import Image from 'next/image';
import styles from '../styles/CityCard.module.scss';

const formatTemp = (value) => `${Math.round(value)}°C`;

const CityCard = ({ city, onOpen, onRefresh, onRemove }) => {
  return (
    <article className={styles.card}>
      <button className={styles.cardButton} onClick={() => onOpen(city)} type="button">
        <div className={styles.header}>
          <div>
            <h3 className={styles.title}>{city.name}</h3>
            <p className={styles.subtitle}>{city.country}</p>
          </div>
          {city.icon ? (
            <Image
              src={`https://openweathermap.org/img/wn/${city.icon}@2x.png`}
              alt={city.description || 'Weather icon'}
              width={56}
              height={56}
            />
          ) : null}
        </div>
        <div className={styles.mainInfo}>
          <p className={styles.temp}>{formatTemp(city.temp)}</p>
          <p className={styles.desc}>{city.description}</p>
          <p className={styles.meta}>Оновлено: {new Date(city.updatedAt).toLocaleTimeString()}</p>
        </div>
      </button>
      <div className={styles.actions}>
        <button className={styles.actionButton} onClick={() => onRefresh(city)} type="button">
          Оновити
        </button>
        <button className={styles.actionButtonAlt} onClick={() => onRemove(city.id)} type="button">
          Видалити
        </button>
      </div>
    </article>
  );
};

export default CityCard;
