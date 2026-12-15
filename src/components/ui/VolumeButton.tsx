"use client"
import styles from './VolumeButton.module.css';

interface BtnProps{
    onVolumeState: boolean,
    onClick : ()=> void
}

/**
 * Mute / unmute toggle with a speaker icon.
 */
const VolumeButton = ({ onVolumeState, onClick }: BtnProps) => {
  return (
    <div>
      <input
        type="checkbox"
        aria-label="Toggle mute"
        onChange={onClick}
        checked={onVolumeState}
        id="checkboxInput"
        className={styles.checkboxInput}
      />
      <label htmlFor="checkboxInput" className={styles.toggleSwitch}>
        <div className={styles.speaker}>
          <svg xmlns="http://www.w3.org/2000/svg" version="1.0" viewBox="0 0 75 75">
            <path d="M39.389,13.769 L22.235,28.606 L6,28.606 L6,47.699 L21.989,47.699 L39.389,62.75 L39.389,13.769z" style={{stroke: '#000', strokeWidth: 5, strokeLinejoin: 'round', fill: '#000'}} />
            <path d="M48,27.6a19.5,19.5 0 0 1 0,21.4M55.1,20.5a30,30 0 0 1 0,35.6M61.6,14a38.8,38.8 0 0 1 0,48.6" style={{fill: 'none', stroke: '#000', strokeWidth: 5, strokeLinecap: 'round'}} />
          </svg>
        </div>
        <div className={styles.muteSpeaker}>
          <svg version="1.0" viewBox="0 0 75 75" stroke="#000" strokeWidth={5}>
            <path d="m39,14-17,15H6V48H22l17,15z" fill="#000" strokeLinejoin="round" />
            <path d="m49,26 20,24m0-24-20,24" fill="#000" strokeLinecap="round" />
          </svg>
        </div>
      </label>
    </div>
  );
}

export default VolumeButton;
