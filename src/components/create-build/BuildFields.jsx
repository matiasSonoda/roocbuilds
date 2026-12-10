import { BUILD_TYPES, JOB_CLASSES, LANGUAGE, SERVERS } from './buildFormConstants';
import styles from '../CreateBuildForm.module.css';

export function BuildFields({ register, errors }) {
  return (
    <>
      <div className={styles.formGroup}>
        <label className={styles.label} htmlFor="build-title">Build title:</label>
        <input
          className={styles.input}
          id="build-title"
          type="text"
          {...register('title', { required: 'Required' })}
        />
        {errors.title && <span className={styles.errorText}>{errors.title.message}</span>}
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label} htmlFor="build-author">Author:</label>
        <input
          className={styles.input}
          id="build-author"
          type="text"
          {...register('author', { required: 'Required' })}
        />
        {errors.author && <span className={styles.errorText}>{errors.author.message}</span>}
      </div>

      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label className={styles.label} htmlFor="build-job-class">Job class:</label>
          <select
            className={styles.select}
            id="build-job-class"
            {...register('jobClass', { required: 'Required' })}
          >
            <option value="">-- Select --</option>
            {JOB_CLASSES.map((jobClass) => (
              <option key={jobClass} value={jobClass}>{jobClass}</option>
            ))}
          </select>
          {errors.jobClass && <span className={styles.errorText}>{errors.jobClass.message}</span>}
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label} htmlFor="build-type">Build Type:</label>
          <select
            className={styles.select}
            id="build-type"
            {...register('buildType', { required: 'Required' })}
          >
            <option value="">-- Select --</option>
            {BUILD_TYPES.map(({ value, label }) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
          {errors.buildType && <span className={styles.errorText}>{errors.buildType.message}</span>}
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label} htmlFor="build-language">Language:</label>
          <select
            className={styles.select}
            id="build-language"
            {...register('language', { required: 'Required' })}
          >
            <option value="">-- Select --</option>
            {LANGUAGE.map((language) => (
              <option key={language} value={language}>{language}</option>
            ))}
          </select>
          {errors.language && <span className={styles.errorText}>{errors.language.message}</span>}
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label} htmlFor="build-server">Server:</label>
          <select
            className={styles.select}
            id="build-server"
            {...register('server', { required: 'Required' })}
          >
            <option value="">-- Select --</option>
            {SERVERS.map(({ value, label }) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
          {errors.server && <span className={styles.errorText}>{errors.server.message}</span>}
        </div>
      </div>
      <label className={styles.videoOption}>
        <input
          type="checkbox"
          aria-labelledby="video-option-title"
          aria-describedby="video-option-hint"
          {...register('isVideo')}
        />
        <span>
          <strong id="video-option-title">Video-only guide</strong>
          <span id="video-option-hint" className={styles.videoHint}>
            Check this if your video contains the entire guide.
          </span>
        </span>
      </label>
    </>
  );
}
