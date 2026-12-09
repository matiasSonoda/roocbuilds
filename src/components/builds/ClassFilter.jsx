import { useEffect, useRef, useState } from 'react';
import { Button } from '../ui/Button';
import { BUILD_TYPES, LANGUAGE, SERVERS } from '../create-build/buildFormConstants';
import styles from './ClassFilter.module.css';

const classes = [
  { value: 'all', label: 'All Class' },
  { value: 'Lord Knight', label: 'Lord Knight' },
  { value: 'Paladin', label: 'Paladin' },
  { value: 'Sniper', label: 'Sniper' },
  { value: 'Minstrel', label: 'Minstrel' },
  { value: 'Gypsy', label: 'Gypsy' },
  { value: 'Assasin Cross', label: 'Assasin Cross' },
  { value: 'Stalker', label: 'Stalker' },
  { value: 'High Priest', label: 'High Priest' },
  { value: 'Champion', label: 'Champion' },
  { value: 'High Wizzard', label: 'High Wizzard' },
  { value: 'Professor', label: 'Professor' },
  { value: 'Biochemist', label: 'Biochemist' },
  { value: 'Summoner', label: 'Summoner'},
  { value: 'Rebellion', label: 'Rebellion'}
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

export function ClassFilter({
  selectedClass, onClassChange, selectedType, onTypeChange,
  selectedLanguage, onLanguageChange, selectedServer, onServerChange,
  selectedVideo, onVideoChange,
}) {
  return (
    <section className={styles.filterContainer}>
      <FilterDropdown label="Job Class" options={classes} value={selectedClass} onChange={onClassChange} />
      <FilterDropdown label="Type" options={types} value={selectedType} onChange={onTypeChange} />
      <FilterDropdown label="Language" options={languages} value={selectedLanguage} onChange={onLanguageChange} />
      <FilterDropdown label="Server" options={servers} value={selectedServer} onChange={onServerChange} />
      <FilterDropdown label="Guide format" options={formats} value={selectedVideo} onChange={onVideoChange} />
    </section>
  );
}
