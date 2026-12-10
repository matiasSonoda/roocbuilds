import { useEffect, useRef, useState } from 'react';
import { Button } from '../ui/Button';
import { BUILD_TYPES, LANGUAGE, SERVERS } from '../create-build/buildFormConstants';
import styles from './ClassFilter.module.css';

const classes = [
  { value: 'all', label: 'All Classes' },
  { value: 'LORD_KNIGHT', label: 'Lord Knight' },
  { value: 'PALADIN', label: 'Paladin' },
  { value: 'SNIPER', label: 'Sniper' },
  { value: 'MINSTREL', label: 'Minstrel' },
  { value: 'GYPSY', label: 'Gypsy' },
  { value: 'ASSASIN_CROSS', label: 'Assasin Cross' },
  { value: 'STALKER', label: 'Stalker' },
  { value: 'HIGH_PRIEST', label: 'High Priest' },
  { value: 'CHAMPION', label: 'Champion' },
  { value: 'HIGH_WIZZARD', label: 'High Wizzard' },
  { value: 'PROFESSOR', label: 'Professor' },
  { value: 'MASTERSMITH', label: 'Mastersmith' },
  { value: 'BIOCHEMIST', label: 'Biochemist' },
  { value: 'SUMMONER', label: 'Summoner' },
  { value: 'REBELLION', label: 'Rebellion' },
];

const types = [{ value: 'all', label: 'All Types' }, ...BUILD_TYPES];
const languages = [
  { value: 'all', label: 'All Languages' },
  ...LANGUAGE.map((value) => ({ value, label: value })),
];
const servers = [{ value: 'all', label: 'All Servers' }, ...SERVERS];
const formats = [
  { value: 'all', label: 'All Guides' },
  { value: true, label: 'Video-only guides' },
  { value: false, label: 'Other guides' },
];

function FilterDropdown({ label, options, value, onChange }) {
  const [open, setOpen] = useState(false);
  const wrapper = useRef(null);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event) {
      if (!wrapper.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener('mousedown', closeOutside);
    return () => document.removeEventListener('mousedown', closeOutside);
  }, [open]);

  return (
    <div className={styles.dropdownWrapper} ref={wrapper}>
      <Button
        variant="secondary"
        className={styles.dropdownButton}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span className={styles.buttonTextContent}>
          <span className={styles.buttonCategory}>{label}</span>
          <span className={styles.buttonValue}>{options.find(option => option.value === value)?.label}</span>
        </span>
        <span aria-hidden="true" className={`${styles.arrow} ${open ? styles.arrowOpen : ''}`}>▼</span>
      </Button>
      {open && (
        <div className={styles.dropdownMenu}>
          {options.map((option) => (
            <button
              key={String(option.value)}
              type="button"
              aria-pressed={value === option.value}
              className={`${styles.dropdownItem} ${value === option.value ? styles.activeItem : ''}`}
              onClick={() => {
                onChange(option.value);
                setOpen(false);
              }}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function ClassFilter({ filters, onChange }) {
  return (
    <section className={styles.filterContainer}>
      <FilterDropdown label="Job Class" options={classes} value={filters.jobClass ?? 'all'} onChange={(value) => onChange('jobClass', value)} />
      <FilterDropdown label="Type" options={types} value={filters.buildType ?? 'all'} onChange={(value) => onChange('buildType', value)} />
      <FilterDropdown label="Language" options={languages} value={filters.language ?? 'all'} onChange={(value) => onChange('language', value)} />
      <FilterDropdown label="Server" options={servers} value={filters.server ?? 'all'} onChange={(value) => onChange('server', value)} />
      <FilterDropdown label="Guide format" options={formats} value={filters.isVideo ?? 'all'} onChange={(value) => onChange('isVideo', value)} />
    </section>
  );
}
