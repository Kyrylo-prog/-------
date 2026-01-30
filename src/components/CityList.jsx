import CityCard from './CityCard';
import styles from '../styles/CityList.module.scss';

const CityList = ({ cities, onOpen, onRefresh, onRemove }) => {
  if (!cities.length) {
    return <p className={styles.empty}>Додайте перше місто, щоб побачити погоду.</p>;
  }

  return (
    <section className={styles.grid}>
      {cities.map((city) => (
        <CityCard
          key={city.id}
          city={city}
          onOpen={onOpen}
          onRefresh={onRefresh}
          onRemove={onRemove}
        />
      ))}
    </section>
  );
};

export default CityList;
