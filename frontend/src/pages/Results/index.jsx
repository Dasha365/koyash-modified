import { useLocation, useNavigate, Link } from 'react-router-dom';
import './Results.css';
import logo from '../../assets/quiz/logo.png';
import sceneLoading from '../../assets/quiz/scene-loading.png';

const STEP_EMOJI = {
  cleanse: '🧴',
  tone: '💧',
  serum: '✨',
  moisturize: '🌸',
  spf: '☀️',
  exfoliant: '🌿',
  mask: '🫧',
};

const fmt = (n) => Number(n).toLocaleString('ru-RU');
const category = (j) => (j.what_it_does || []).join(' + ');

function NoResults({ onRetake }) {
  return (
    <div className="noResultsPage">
      <header className="noResultsHeader">
        <img className="noResultsLogo" src={logo} alt="Koyash" />
        <div className="noResultsBar" />
      </header>

      <img className="noResultsScene" src={sceneLoading} alt="" aria-hidden="true" />

      <div className="noResultsContent">
        <span className="noResultsNotePill">
          Я всё проверила, солнышко. Но точного совпадения пока не нашлось.
        </span>
        <h1 className="noResultsTitle">Ничего идеального не нашлось ♡</h1>
        <p className="noResultsText">
          По твоим ответам среди уходовой косметики не нашлось средств,
          которые подошли бы без компромиссов. Можно немного смягчить фильтры
          и попробовать снова.
        </p>
        <div className="noResultsActions">
          <button className="btnPrimary" type="button" onClick={onRetake}>
            Пройти заново
          </button>
          <Link to="/" className="btnGhost">
            Выйти
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function Results() {
  const location = useLocation();
  const navigate = useNavigate();
  const { results, error } = location.state || {};

  const handleRetake = () => navigate('/quiz');

  if (error || !results || results.noResults || !results.bag || results.bag.length === 0) {
    return <NoResults onRetake={handleRetake} />;
  }

  const { bag, meta } = results;
  const [featured, ...rest] = bag;
  const fp = featured.product;
  const fj = featured.justification;

  return (
    <div className="resultsPage">
      <header className="resultsHeader">
        <img className="resultsLogo" src={logo} alt="Koyash" />
        <div className="resultsHeaderBar" />
      </header>

      <div className="resultsIntro">
        <span className="resultsNotePill">
          Солнце кладёт перед тобой аккуратный листок с подборкой.
        </span>
        <p className="resultsNarrative">
          — Вот, солнышко. Это твоя косметичка. Я подобрала каждое средство под
          тебя — и сейчас объясню почему.
        </p>
        <h1 className="resultsTitle">
          Вот твоя косметичка <span className="heart">♡</span>
        </h1>
      </div>

      <div className="resultsBody">
        {/* Featured first product */}
        <div className="featured">
          <div className="featuredImageCard">
            {fp.image_url ? (
              <img className="featuredImage" src={fp.image_url} alt="" />
            ) : (
              <span className="featuredImagePh">
                {STEP_EMOJI[fp.routine_step] || '🧴'}
              </span>
            )}
          </div>

          <div className="featuredRight">
            <div className="featuredHeaderBar">
              <div className="featuredHeaderInfo">
                <p className="featuredRole">{fj.role}</p>
                <h2 className="featuredName">{fp.name}</h2>
                <p className="featuredCategory">{category(fj)}</p>
              </div>
              <span className="featuredPrice">{fmt(fp.price_rub)} ₽</span>
            </div>

            <div className="featuredBody">
              {fj.key_actives && fj.key_actives.length > 0 && (
                <div className="featuredActives">
                  {fj.key_actives.map((a) => (
                    <span key={a} className="activeChip">✦ {a}</span>
                  ))}
                </div>
              )}
              {fj.summary_ru && <p className="featuredWhy">{fj.summary_ru}</p>}
              <p className="featuredFreq">{fp.frequency} · {fp.brand}</p>
            </div>
          </div>
        </div>

        {/* Remaining products grid */}
        {rest.length > 0 && (
          <div className="resultsGrid">
            {rest.map(({ product: p, justification: j }) => (
              <div key={p.id} className="productCard">
                <div className="productImageBox">
                  {p.image_url ? (
                    <img className="productImage" src={p.image_url} alt="" />
                  ) : (
                    <span className="productImagePh">
                      {STEP_EMOJI[p.routine_step] || '🧴'}
                    </span>
                  )}
                </div>
                <div className="productInfo">
                  <p className="productRole">{j.role}</p>
                  <h3 className="productName">{p.name}</h3>
                  <p className="productCategory">{category(j)}</p>
                  {j.summary_ru && <p className="productWhy">{j.summary_ru}</p>}
                  <p className="productPrice">{fmt(p.price_rub)} ₽</p>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="resultsTotal">
          Сумма: <span className="sum">{fmt(meta.total_price_rub)} ₽</span>
        </div>
        <p className="resultsTotalNote">стоимость полного набора ухода на 2–3 месяца</p>
        {meta.note && <p className="resultsNote">{meta.note}</p>}

        <div className="resultsActions">
          <button className="btnPrimary" type="button" onClick={handleRetake}>
            Пройти заново
          </button>
          <Link to="/" className="btnGhost">
            На главную
          </Link>
        </div>
      </div>
    </div>
  );
}
