import styles from '../styles/TempChart.module.scss';

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const TempChart = ({ hourly }) => {
  if (!hourly?.length) {
    return <p className={styles.empty}>Немає даних за сьогодні.</p>;
  }

  const temps = hourly.map((item) => item.main?.temp).filter((value) => typeof value === 'number');
  const min = Math.min(...temps);
  const max = Math.max(...temps);
  const range = max - min || 1;
  const chartHeight = 180;

  return (
    <div className={styles.chart}>
      {hourly.map((item) => {
        const temp = item.main?.temp ?? min;
        const percent = clamp(((temp - min) / range) * 100, 0, 100);
        const heightPx = Math.max(40, Math.round((percent / 100) * chartHeight));
        const timeLabel = item.dt_txt?.slice(11, 16);
        return (
          <div className={styles.barWrap} key={item.dt}>
            <div className={styles.bar} style={{ height: `${heightPx}px` }}>
              <span>{Math.round(temp)}°</span>
            </div>
            <small>{timeLabel}</small>
          </div>
        );
      })}
    </div>
  );
};

export default TempChart;
