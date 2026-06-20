import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Loading.css';
import logo from '../../assets/quiz/logo.png';
import sceneLoading from '../../assets/quiz/scene-loading.png';
import { buildRequest } from './quizConfig';

const LOADING_STEPS = [
  'Смотрю, что подойдёт именно тебе...',
  'Проверяю составы...',
  'Убираю лишнее...',
  'Собираю косметичку...',
  'Почти готово, солнышко...',
];

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export default function Loading({ answers }) {
  const navigate = useNavigate();
  const [visibleCount, setVisibleCount] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Animate steps appearing one by one
    LOADING_STEPS.forEach((_, i) => {
      setTimeout(() => {
        setVisibleCount(i + 1);
        setProgress(Math.round(((i + 1) / LOADING_STEPS.length) * 80));
      }, i * 700);
    });

    // Fetch recommendations
    const request = buildRequest(answers);
    fetch(`${API_URL}/recommend`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
    })
      .then((res) => {
        if (!res.ok) {
          if (res.status === 422) {
            return res.json().then((data) => {
              const code = data?.detail?.error?.code;
              if (code === 'NO_PRODUCTS_AVAILABLE') {
                return { noResults: true };
              }
              throw new Error('API error');
            });
          }
          throw new Error('API error');
        }
        return res.json();
      })
      .then((data) => {
        setProgress(100);
        setTimeout(() => {
          navigate('/results', { state: { results: data, answers } });
        }, 600);
      })
      .catch(() => {
        navigate('/results', { state: { error: true, answers } });
      });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="loadingPage">
      <header className="loadingHeader">
        <img className="loadingLogo" src={logo} alt="Koyash" />
      </header>

      <div className="loadingBody">
        <img className="loadingScene" src={sceneLoading} alt="" aria-hidden="true" />

        <h1 className="loadingTitle">Подбираю уход именно для тебя...</h1>

        <ul className="loadingSteps">
          {LOADING_STEPS.map((text, i) => (
            <li
              key={i}
              className={`loadingStep${i < visibleCount ? ' visible' : ''}${i < visibleCount - 1 ? ' done' : ''}`}
            >
              — {text}
            </li>
          ))}
        </ul>

        <div className="loadingBarWrap">
          <div className="loadingBarFill" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}
