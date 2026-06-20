import './QuizStep.css';
import Stage from './Stage';
import logo from '../../assets/quiz/logo.png';

export default function QuizStep({ step, answer, progressPct, onChange, onNext, onBack }) {
  const isTip = step.type === 'tip';
  const sceneSide = isTip ? 'left' : 'right';
  const colSide = isTip ? 'colRight' : 'colLeft';

  function handleOptionClick(value) {
    if (step.type === 'single') {
      onChange(value);
    } else if (step.type === 'multi') {
      const current = answer || [];
      if (value === null) {
        onChange(current.includes(null) ? [] : [null]);
        return;
      }
      const without = current.filter((v) => v !== null);
      if (without.includes(value)) {
        onChange(without.filter((v) => v !== value));
      } else {
        if (step.max && without.length >= step.max) return;
        onChange([...without, value]);
      }
    }
  }

  const isSelected = (value) =>
    step.type === 'single'
      ? answer === value
      : Array.isArray(answer) && answer.includes(value);

  function canProceed() {
    if (isTip) return true;
    if (step.type === 'input') return Boolean(answer && String(answer).trim());
    if (step.type === 'single') return answer !== null && answer !== undefined;
    if (step.type === 'multi') return Array.isArray(answer) && answer.length > 0;
    return true;
  }

  return (
    <Stage>
      <div className="anketaRoot">
        <img className="aLogo" src={logo} alt="Koyash" />
        <div className="aTrack">
          <div className="aFill" style={{ width: `${progressPct}%` }} />
        </div>

        {step.scene && (
          <img className={`aScene ${sceneSide}`} src={step.scene} alt="" aria-hidden="true" />
        )}

        <div className={`aCol ${colSide}`}>
          {isTip ? (
            <>
              <span className="aNote"><span className="aNoteLabel">{step.noteLabel}</span></span>
              <h2 className="aTipTitle">{step.title}</h2>
              <p className="aTipBody">{step.body}</p>
              {step.highlight && <span className="aTipHi">{step.highlight}</span>}
            </>
          ) : (
            <>
              {step.note && <span className="aNote">{step.note}</span>}
              {step.noteBody && <p className="aNarrative">{step.noteBody}</p>}
              <h2 className="aHeading">{step.question}</h2>
              {step.subQuestion && <p className="aSub">{step.subQuestion}</p>}

              {step.type === 'input' && (
                <input
                  className="aInput"
                  type="number"
                  min="10"
                  max="100"
                  placeholder={step.placeholder}
                  value={answer || ''}
                  onChange={(e) => onChange(e.target.value)}
                />
              )}

              {(step.type === 'single' || step.type === 'multi') && (
                <div className="aOptions">
                  {step.options.map((opt) => (
                    <button
                      key={opt.value ?? 'none'}
                      type="button"
                      className={`aOption${isSelected(opt.value) ? ' selected' : ''}`}
                      onClick={() => handleOptionClick(opt.value)}
                    >
                      <span className="aRadio" />
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        <button className="aBtn aBtnBack" type="button" onClick={onBack}>Назад</button>
        <button className="aBtn aBtnNext" type="button" onClick={onNext} disabled={!canProceed()}>
          Дальше →
        </button>
      </div>
    </Stage>
  );
}
