import { Button } from '../ui/Button';
import { useState, useRef, useEffect } from 'react';
import styles from './ClassFilter.module.css';

export function ClassFilter({ 
  selectedClass, 
  onClassChange, 
  selectedType, 
  onTypeChange,
  selectedLanguage = 'all',
  onLanguageChange
}) {
  const [isClassOpen, setIsClassOpen] = useState(false);
  const [isTypeOpen, setIsTypeOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);

  const classRef = useRef(null);
  const typeRef = useRef(null);
  const languageRef = useRef(null);

  // Cierra los menús si haces clic fuera de ellos
  useEffect(() => {
    function handleClickOutside(event) {
      if (classRef.current && !classRef.current.contains(event.target)) {
        setIsClassOpen(false);
      }
      if (typeRef.current && !typeRef.current.contains(event.target)) {
        setIsTypeOpen(false);
      }
      if (languageRef.current && !languageRef.current.contains(event.target)) {
        setIsLanguageOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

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
    { value: 'Biochemist', label: 'Biochemist' }
  ];

  const types = [
    { value: 'all', label: 'All Type' },
    { value: 'PVE', label: 'PvE (MVP)' },
    { value: 'PVP', label: 'PvP (Player vs Player)' },
    { value: 'WOE', label: 'WOE (War of Emperium)' }
  ];

  const LANGUAGE = [
    {value:'all', label: 'All Languages'},
    {value: 'English', label: 'English'},
    {value: 'Portuguese', label: 'Portuguese'},
    {value: 'Spanish', label: 'Spanish'}
  ]

  const currentClassLabel = classes.find(c => c.value === selectedClass)?.label || 'All Classes';
  const currentTypeLabel = types.find(t => t.value === selectedType)?.label || 'PvE & PvP';
  const currentLanguageLabel = LANGUAGE.find(l => l.value === selectedLanguage)?.label || 'All Languages';

  return (
    <section className={styles.filterContainer}>
      
      {/* BOTÓN DESPLEGABLE DE CLASE */}
      <div className={styles.dropdownWrapper} ref={classRef}>
        <Button
          variant="secondary"
          className={styles.dropdownButton}
          aria-expanded={isClassOpen}
          onClick={() => setIsClassOpen(!isClassOpen)}
        >
          <span className={styles.buttonTextContent}>
            <span className={styles.buttonCategory}>Job Class</span>
            <span className={styles.buttonValue}>{currentClassLabel}</span>
          </span>
          <span className={`${styles.arrow} ${isClassOpen ? styles.arrowOpen : ''}`}>▼</span>
        </Button>

        {isClassOpen && (
          <div className={styles.dropdownMenu}>
            {classes.map((c) => (
              <button
                key={c.value}
                type="button"
                className={`${styles.dropdownItem} ${selectedClass === c.value ? styles.activeItem : ''}`}
                onClick={() => {
                  onClassChange(c.value);
                  setIsClassOpen(false);
                }}
              >
                {c.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* BOTÓN DESPLEGABLE DE TIPO */}
      <div className={styles.dropdownWrapper} ref={typeRef}>
        <Button
          variant="secondary"
          className={styles.dropdownButton}
          aria-expanded={isTypeOpen}
          onClick={() => setIsTypeOpen(!isTypeOpen)}
        >
          <span className={styles.buttonTextContent}>
            <span className={styles.buttonCategory}>Type</span>
            <span className={styles.buttonValue}>{currentTypeLabel}</span>
          </span>
          <span className={`${styles.arrow} ${isTypeOpen ? styles.arrowOpen : ''}`}>▼</span>
        </Button>

        {isTypeOpen && (
          <div className={styles.dropdownMenu}>
            {types.map((t) => (
              <button
                key={t.value}
                type="button"
                className={`${styles.dropdownItem} ${selectedType === t.value ? styles.activeItem : ''}`}
                onClick={() => {
                  onTypeChange(t.value);
                  setIsTypeOpen(false);
                }}
              >
                {t.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className={styles.dropdownWrapper} ref={languageRef}>
        <Button
          variant="secondary"
          className={styles.dropdownButton}
          aria-expanded={isLanguageOpen}
          onClick={() => setIsLanguageOpen(!isLanguageOpen)}
        >
          <span className={styles.buttonTextContent}>
            <span className={styles.buttonCategory}>Language</span>
            <span className={styles.buttonValue}>{currentLanguageLabel}</span>
          </span>
          <span className={`${styles.arrow} ${isLanguageOpen ? styles.arrowOpen : ''}`}>▼</span>
        </Button>

        {isLanguageOpen && (
          <div className={styles.dropdownMenu}>
            {LANGUAGE.map((l) => (
              <button
                key={l.value}
                type="button"
                className={`${styles.dropdownItem} ${selectedLanguage === l.value ? styles.activeItem : ''}`}
                onClick={() => {
                  onLanguageChange(l.value);
                  setIsLanguageOpen(false);
                }}
              >
                {l.label}
              </button>
            ))}
          </div>
        )}
      </div>

    </section>
  );
}
