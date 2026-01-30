import { useState } from 'react';
import styles from '../styles/AddCityForm.module.scss';

const AddCityForm = ({ onAddCity, isLoading }) => {
  const [value, setValue] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = value.trim();

    if (!trimmed) {
      setError('Введіть назву міста');
      return;
    }

    setError('');
    onAddCity(trimmed)
      .then(() => setValue(''))
      .catch((err) => setError(err.message || 'Не вдалося додати місто'));
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.inputWrap}>
        <label className={styles.label} htmlFor="city-input">
          Додати місто
        </label>
        <input
          id="city-input"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Наприклад: Львів"
          className={styles.input}
          autoComplete="off"
        />
      </div>
      <button className={styles.button} type="submit" disabled={isLoading}>
        {isLoading ? 'Завантаження…' : 'Додати'}
      </button>
      {error ? <p className={styles.error}>{error}</p> : null}
    </form>
  );
};

export default AddCityForm;
