import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import AddCityForm from '../components/AddCityForm';
import CityList from '../components/CityList';
import { fetchCurrentWeatherByCity } from '../lib/openWeather';
import { useWeatherStore, selectCities } from '../store/weatherStore';
import styles from '../styles/Home.module.scss';

const HomePage = () => {
  const router = useRouter();
  const cities = useWeatherStore(selectCities);
  const addCityWeather = useWeatherStore((state) => state.addCityWeather);
  const removeCity = useWeatherStore((state) => state.removeCity);
  const [loadingId, setLoadingId] = useState(null);
  const [isAdding, setIsAdding] = useState(false);
  const [refreshError, setRefreshError] = useState('');

  const sortedCities = useMemo(
    () => [...cities].sort((a, b) => b.updatedAt - a.updatedAt),
    [cities]
  );

  const handleAddCity = async (cityName) => {
    setIsAdding(true);
    setRefreshError('');
    try {
      const data = await fetchCurrentWeatherByCity(cityName);
      addCityWeather(data);
    } catch (error) {
      throw error;
    } finally {
      setIsAdding(false);
    }
  };

  const handleRefresh = async (city) => {
    setLoadingId(city.id);
    setRefreshError('');
    try {
      const data = await fetchCurrentWeatherByCity(city.name);
      addCityWeather(data);
    } catch (error) {
      setRefreshError('Не вдалося оновити погоду.');
    } finally {
      setLoadingId(null);
    }
  };

  const handleRefreshAll = async () => {
    if (!cities.length) return;
    setRefreshError('');
    try {
      await Promise.all(cities.map((city) => fetchCurrentWeatherByCity(city.name).then(addCityWeather)));
    } catch (error) {
      setRefreshError('Деякі міста не вдалося оновити.');
    }
  };

  const hasRefreshedOnLoad = useRef(false);

  useEffect(() => {
    if (!hasRefreshedOnLoad.current && cities.length) {
      hasRefreshedOnLoad.current = true;
      handleRefreshAll();
    }
  }, [cities.length]);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1>Погода у вибраних містах</h1>
          <p>Додайте міста, щоб стежити за актуальною погодою.</p>
        </div>
        <button className={styles.refreshAll} onClick={handleRefreshAll} type="button">
          Оновити все
        </button>
      </header>

      <AddCityForm onAddCity={handleAddCity} isLoading={isAdding} />
      {refreshError ? <p className={styles.error}>{refreshError}</p> : null}

      <CityList
        cities={sortedCities}
        onOpen={(city) => router.push(`/city/${city.id}`)}
        onRefresh={handleRefresh}
        onRemove={removeCity}
      />

      {loadingId ? <p className={styles.loading}>Оновлення...</p> : null}
    </div>
  );
};

export default HomePage;
