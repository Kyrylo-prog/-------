import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import CityDetails from '../../components/CityDetails';
import { fetchHourlyForecast, filterTodayHourly } from '../../lib/openWeather';
import { useWeatherStore } from '../../store/weatherStore';
import styles from '../../styles/CityPage.module.scss';

const CityPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const cityId = id ? Number(id) : null;
  const city = useWeatherStore((state) => (cityId ? state.getCityById(cityId) : null));
  const [hourly, setHourly] = useState([]);
  const [status, setStatus] = useState('idle');

  useEffect(() => {
    if (!city?.coord) return;
    setStatus('loading');
    fetchHourlyForecast(city.coord)
      .then((data) => {
        setHourly(filterTodayHourly(data.list || [], data.city?.timezone || 0));
        setStatus('success');
      })
      .catch(() => setStatus('error'));
  }, [city?.coord?.lat, city?.coord?.lon]);

  if (!city) {
    return (
      <div className={styles.page}>
        <Link href="/" className={styles.back}>
          ← До списку міст
        </Link>
        <p>Місто не знайдено. Поверніться та додайте його знову.</p>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <Link href="/" className={styles.back}>
        ← До списку міст
      </Link>
      {status === 'error' ? <p className={styles.error}>Не вдалося отримати прогноз.</p> : null}
      <CityDetails city={city} hourly={hourly} />
      {status === 'loading' ? <p className={styles.loading}>Завантаження графіку…</p> : null}
    </div>
  );
};

export default CityPage;
