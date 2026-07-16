import { useState } from 'react';
import { CheckCircle, XCircle, RotateCcw, Trophy } from 'lucide-react';
import { quizPreguntas } from '../data/animales';
import './Quiz.css';

export default function Quiz() {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [answered, setAnswered] = useState(false);

  const q = quizPreguntas[idx];

  const elegir = (i) => {
    if (answered) return;
    setSelected(i);
    setAnswered(true);
    if (i === q.correcta) setScore(s => s + 1);
  };

  const siguiente = () => {
    if (idx + 1 >= quizPreguntas.length) { setDone(true); return; }
    setIdx(i => i + 1);
    setSelected(null);
    setAnswered(false);
  };

  const reiniciar = () => {
    setIdx(0); setScore(0); setSelected(null); setAnswered(false); setDone(false);
  };

  if (done) return (
    <main className="section">
      <div className="container quiz-result">
        <Trophy size={56} className="trophy-icon" />
        <h2>Quiz completado</h2>
        <p>Obtuviste <strong>{score}</strong> de <strong>{quizPreguntas.length}</strong> respuestas correctas.</p>
        <div className="score-bar-wrap">
          <div className="score-bar" style={{ width: `${(score / quizPreguntas.length) * 100}%` }} />
        </div>
        <p className="score-label">
          {score === quizPreguntas.length ? '¡Perfecto! Eres un experto del reino animal.' :
           score >= quizPreguntas.length / 2 ? '¡Bien hecho! Sabes bastante del mundo animal.' :
           'Sigue explorando, hay mucho por descubrir.'}
        </p>
        <button className="btn btn-primary" onClick={reiniciar}>
          <RotateCcw size={15} /> Intentar de nuevo
        </button>
      </div>
    </main>
  );

  return (
    <main className="section">
      <div className="container">
        <div className="section-header">
          <h1 className="section-title">Quiz Animal</h1>
          <p className="section-subtitle">Pon a prueba tus conocimientos sobre el reino animal</p>
        </div>

        <div className="quiz-wrap">
          <div className="quiz-progress">
            <span>{idx + 1} / {quizPreguntas.length}</span>
            <div className="progress-bar-bg">
              <div className="progress-bar-fill" style={{ width: `${((idx + 1) / quizPreguntas.length) * 100}%` }} />
            </div>
            <span>Puntaje: {score}</span>
          </div>

          <div className="quiz-card">
            <p className="quiz-q">{q.pregunta}</p>
            <div className="opciones">
              {q.opciones.map((op, i) => {
                let cls = 'opcion';
                if (answered) {
                  if (i === q.correcta) cls += ' correct';
                  else if (i === selected) cls += ' wrong';
                }
                return (
                  <button key={i} className={cls} onClick={() => elegir(i)}>
                    <span className="opcion-letter">{String.fromCharCode(65 + i)}</span>
                    {op}
                    {answered && i === q.correcta && <CheckCircle size={18} className="check-icon" />}
                    {answered && i === selected && i !== q.correcta && <XCircle size={18} className="x-icon" />}
                  </button>
                );
              })}
            </div>

            {answered && (
              <div className="explicacion">
                <p>{q.explicacion}</p>
                <button className="btn btn-primary" onClick={siguiente}>
                  {idx + 1 < quizPreguntas.length ? 'Siguiente pregunta' : 'Ver resultados'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
