import './QuizStep.css';
import logo from '../../assets/quiz/logo.png';
import { TOTAL_QUESTION_STEPS } from './quizConfig';

export default function QuizStep({ step, answer, onChange, onNext, onBack }) {
  const questionStep = step.questionStep;
  const progressPct = questionStep
    ? (questionStep / TOTAL_QUESTION_STEPS) * 100
    : 0;

  const isTip = step.type === 'tip';
  // Tips: illustration on the LEFT, content on the RIGHT. Questions: reverse.
  const sceneSide = isTip ? 'left' : 'right';
  const contentSide = isTip ? 'contentRight' : 'contentLeft';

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

  function isSelected(value) {
    if (step.type === 'single') return answer === value;
    return Array.isArray(answer) && answer.includes(value);
  }

  function canProceed() {
    if (isTip) return true;
    if (step.type === 'input') return Boolean(answer && String(answer).trim());
    if (step.type === 'single') return answer !== null && answer !== undefined;
    if (step.type === 'multi') return Array.isArray(answer) && answer.length > 0;
    return true;
  }

  return (
    <div className="anketaViewport">
      <div className="anketaScreen">
        <img className="anketaLogo" src={logo} alt="Koyash" />
        {questionStep && (
          <span className="anketaStepLabel">
            Шаг {questionStep} из {TOTAL_QUESTION_STEPS}
          </span>
        )}

        <div className="anketaProgressTrack">
          <div className="anketaProgressFill" style={{ width: `${progressPct}%` }} />
        </div>

        {step.scene && (
          <img
            className={`anketaScene ${sceneSide}`}
            src={step.scene}
            alt=""
            aria-hidden="true"
          />
        )}

        <div className={`anketaContent ${contentSide}`}>
          {/* Note pill */}
          {isTip ? (
            <span className="anketaNotePill">
              <span className="anketaNotePillLabel">{step.noteLabel}</span>
            </span>
          ) : (
            step.note && <span className="anketaNotePill">{step.note}</span>
          )}

          {/* Narrative paragraph (questions only) */}
          {!isTip && step.noteBody && (
            <p className="anketaNarrative">{step.noteBody}</p>
          )}

          {/* Tip content */}
          {isTip && (
            <>
              <h2 className="anketaTipTitle">{step.title}</h2>
              <p className="anketaTipBody">{step.body}</p>
              {step.highlight && (
                <span className="anketaTipHighlight">{step.highlight}</span>
              )}
            </>
          )}

          {/* Question content */}
          {!isTip && (
            <>
              <h2 className="anketaHeading">{step.question}</h2>
              {step.subQuestion && (
                <p className="anketaSubHeading">{step.subQuestion}</p>
              )}

              {step.type === 'input' && (
                <input
                  className="anketaInput"
                  type="number"
                  min="10"
                  max="100"
                  placeholder={step.placeholder}
                  value={answer || ''}
                  onChange={(e) => onChange(e.target.value)}
                />
              )}

              {(step.type === 'single' || step.type === 'multi') && (
                <div className="anketaOptions">
                  {step.options.map((opt) => (
                    <button
                      key={opt.value ?? 'none'}
                      type="button"
                      className={`anketaOption${isSelected(opt.value) ? ' selected' : ''}`}
                      onClick={() => handleOptionClick(opt.value)}
                    >
                      <span className="anketaRadio" />
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        <div className="anketaNav">
          <button className="anketaBtn anketaBtnBack" type="button" onClick={onBack}>
            Назад
          </button>
          <button
            className="anketaBtn anketaBtnNext"
            type="button"
            onClick={onNext}
            disabled={!canProceed()}
          >
            Дальше →
          </button>
        </div>
      </div>
    </div>
  );
}
