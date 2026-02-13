interface TimerSelectorProps {
  selectedMinutes: number;
  onSelect: (minutes: number) => void;
}

export default function TimerSelector({ selectedMinutes, onSelect }: TimerSelectorProps) {
  const options = [1, 3, 5, 10];

  return (
    <div className="timer-selector">
      {options.map((minutes) => (
        <button
          key={minutes}
          onClick={() => onSelect(minutes)}
          className={`timer-option ${selectedMinutes === minutes ? 'selected' : ''}`}
        >
          <span className="timer-value">{minutes}</span>
          <span className="timer-unit">min</span>
        </button>
      ))}
    </div>
  );
}
