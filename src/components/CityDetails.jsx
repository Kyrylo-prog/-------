import styles from '../styles/CityDetails.module.scss';
import TempChart from './TempChart';

const CityDetails = ({ city, hourly }) => {
  if (!city) {
    return null;
  }

  return (
    <section className={styles.panel}>
      <div className={styles.summary}>
        <h1 className={styles.title}>{city.name}</h1>
        <p className={styles.subtitle}>{city.country}</p>
        <div className={styles.stats}>
          <div>
            <span>Температура</span>
            <strong>{Math.round(city.temp)}°C</strong>
          </div>
          <div>
            <span>Відчувається як</span>
            <strong>{Math.round(city.feelsLike)}°C</strong>
          </div>
          <div>
            <span>Вологість</span>
            <strong>{city.humidity}%</strong>
          </div>
          <div>
            <span>Тиск</span>
            <strong>{city.pressure} hPa</strong>
          </div>
          <div>
            <span>Вітер</span>
            <strong>{city.windSpeed} м/с</strong>
          </div>
        </div>
      </div>
      <div className={styles.chart}>
        <h2>Температура протягом дня</h2>
        <TempChart hourly={hourly} />
      </div>
    </section>
  );
};

export default CityDetails;
