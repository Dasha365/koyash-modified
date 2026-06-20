import { useLocation, useNavigate, Link } from 'react-router-dom';
import './Results.css';
import logo from '../../assets/quiz/logo.png';
import sceneLoading from '../../assets/quiz/scene-loading.png';

import bagCleanser from '../../assets/results/bag-cleanser.png';
import bagToner from '../../assets/results/bag-toner.png';
import bagSerum from '../../assets/results/bag-serum.png';
import bagCream from '../../assets/results/bag-cream.png';
import bagSpf from '../../assets/results/bag-spf.png';
import bagNightCream from '../../assets/results/bag-night-cream.png';
import bagNotFound from '../../assets/results/bag-not-found.png.png';

// routine_step → watercolour bag illustration
const STEP_IMG = {
  cleanse: bagCleanser,
  tone: bagToner,
  serum: bagSerum,
  moisturize: bagCream,
  spf: bagSpf,
  mask: bagNightCream,
  exfoliant: bagSerum,
};
const bagFor = (p) => (p.image_url ? p.image_url : STEP_IMG[p.routine_step] || bagNotFound);

const fmt = (n) => Number(n).toLocaleString('ru-RU');
const category = (j) => (j.what_it_does || []).join(' + ');

function NoResults({ onRetake }) {
  return (
    <div className="noResultsPage">
      <header className="nrHeader">
        <img className="nrLogo" src={logo} alt="Koyash" />
        <div className="nrBar" />
      </header>
      <img className="nrScene" src={sceneLoading} alt="" aria-hidden="true" />
      <div className="nrContent">
        <span className="nrNote">
          Я всё проверила, солнышко. Но точного совпадения пока не нашлось.
        </span>
        <h1 className="nrTitle">Ничего идеального не нашлось ♡</h1>
        <p className="nrText">
          По твоим ответам среди уходовой косметики не нашлось средств, которые
          подошли бы без компромиссов. Можно немного смягчить фильтры и попробовать снова.
        </p>
        <div className="nrActions">
          <button className="rBtnPrimary" type="button" onClick={onRetake}>Пройти заново</button>
          <Link to="/" className="rBtnGhost">Выйти</Link>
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
      <div className="rWrap">
        <header className="rHeader">
          <img className="rLogo" src={logo} alt="Koyash" />
          <div className="rTrack"><div className="rFill" /></div>
        </header>

        <span className="rNote">
          Солнце кладёт перед тобой аккуратный листок с подборкой.
        </span>
        <p className="rNarrative">
          — Вот, солнышко. Это твоя косметичка. Я подобрала каждое средство под
          тебя — и сейчас объясню почему.
        </p>
        <h1 className="rTitle">
          Вот твоя косметичка<span className="heart">♡</span>
        </h1>

        {/* Featured */}
        <div className="rFeatured">
          <div className="rFeatImageCard">
            <img className="rFeatImage" src={bagFor(fp)} alt="" />
          </div>
          <div className="rFeatRight">
            <div className="rFeatBar">
              <div className="rFeatBarInfo">
                <p className="rFeatRole">{fj.role}</p>
                <h2 className="rFeatName">{fp.name}</h2>
                <p className="rFeatCategory">{category(fj)}</p>
              </div>
              <span className="rFeatPrice">{fmt(fp.price_rub)} ₽</span>
            </div>
            {fj.key_actives && fj.key_actives.length > 0 && (
              <div className="rFeatChips">
                {fj.key_actives.map((a) => <span key={a} className="rChip">✦ {a}</span>)}
              </div>
            )}
            {fj.summary_ru && <p className="rFeatWhy">{fj.summary_ru}</p>}
            <p className="rFeatFreq">{fp.frequency} · {fp.brand}</p>
          </div>
        </div>

        {/* Grid */}
        {rest.length > 0 && (
          <div className="rGrid">
            {rest.map(({ product: p, justification: j }) => (
              <div key={p.id} className="rCard">
                <div className="rCardImg"><img src={bagFor(p)} alt="" /></div>
                <div className="rCardInfo">
                  <p className="rCardRole">{j.role}</p>
                  <h3 className="rCardName">{p.name}</h3>
                  <p className="rCardCategory">{category(j)}</p>
                  {j.summary_ru && <p className="rCardWhy">{j.summary_ru}</p>}
                  <p className="rCardPrice">{fmt(p.price_rub)} ₽</p>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="rTotal">Сумма: <span className="sum">{fmt(meta.total_price_rub)} ₽</span></div>
        <p className="rTotalNote">стоимость полного набора ухода на 2–3 месяца</p>
        {meta.note && <p className="rMetaNote">{meta.note}</p>}

        <div className="rActions">
          <button className="rBtnPrimary" type="button" onClick={handleRetake}>Пройти заново</button>
          <Link to="/" className="rBtnGhost">На главную</Link>
        </div>
      </div>
    </div>
  );
}
