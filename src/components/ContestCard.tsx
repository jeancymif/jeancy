import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, CheckCircle, XCircle, Clock, Gift, AlertTriangle } from 'lucide-react';
import { db } from '../lib/firebase';
import { doc, setDoc, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { CONTEST_QUESTIONS, Question } from '../data/contestQuestions';

const TIMER_DURATION = 80; // 1 minute 20 seconds

function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

export default function ContestCard() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  
  const [participantCode, setParticipantCode] = useState<string>('');
  const [playBlockedUntil, setPlayBlockedUntil] = useState<number | null>(null);
  const [globalBlockedUntil, setGlobalBlockedUntil] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(TIMER_DURATION);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Historial des questions utilisées dans cette session pour éviter les répétitions
  const [usedQuestionIds, setUsedQuestionIds] = useState<Set<number>>(new Set());

  useEffect(() => {
    // Participant code logic
    let code = localStorage.getItem('contest_participant_code');
    if (!code) {
      code = 'RDC-' + Math.random().toString(36).substring(2, 6).toUpperCase() + '-' + Math.random().toString(36).substring(2, 6).toUpperCase();
      localStorage.setItem('contest_participant_code', code);
    }
    setParticipantCode(code);

    // Global block listener
    const contestDoc = doc(db, 'contest_state', 'global');
    const unsubscribe = onSnapshot(contestDoc, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data();
        if (data.blockedUntil) {
          const blockedUntil = data.blockedUntil.toMillis ? data.blockedUntil.toMillis() : data.blockedUntil;
          if (Date.now() < blockedUntil) {
            setGlobalBlockedUntil(blockedUntil);
          } else {
            setGlobalBlockedUntil(null);
          }
        }
      }
    });

    return () => unsubscribe();
  }, []);

  // Timer logic
  useEffect(() => {
    if (isPlaying && !showResult) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            setShowResult(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, showResult]);

  const startQuiz = () => {
    // Sélectionner des questions qui n'ont pas été utilisées récemment
    let available = CONTEST_QUESTIONS.filter(q => !usedQuestionIds.has(q.id));
    
    // Si on a épuisé plus de 80% du pool, on réinitialise l'historique de session
    if (available.length < 3) {
      setUsedQuestionIds(new Set());
      available = [...CONTEST_QUESTIONS];
    }

    const selected = shuffleArray(available).slice(0, 3);
    
    // Mettre à jour l'historique
    const nextUsed = new Set(usedQuestionIds);
    selected.forEach(q => nextUsed.add(q.id));
    setUsedQuestionIds(nextUsed);

    setQuestions(selected);
    setCurrentQIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setTimeLeft(TIMER_DURATION);
    setIsPlaying(true);
  };

  const handleAnswer = async (index: number) => {
    if (selectedAnswer !== null || timeLeft <= 0) return;
    
    setSelectedAnswer(index);
    let newScore = score;
    if (index === questions[currentQIndex].correctAnswer) {
      newScore = score + 1;
      setScore(newScore);
    }

    setTimeout(async () => {
      if (currentQIndex < questions.length - 1) {
        setCurrentQIndex(currentQIndex + 1);
        setSelectedAnswer(null);
      } else {
        setShowResult(true);
        if (newScore === 3) {
          // Global block for 3 days
          const threeDaysMs = 3 * 24 * 60 * 60 * 1000;
          const blockedUntil = Date.now() + threeDaysMs;
          
          try {
            await setDoc(doc(db, 'contest_state', 'global'), {
              blockedUntil: blockedUntil,
              winnerCode: participantCode,
              wonAt: serverTimestamp()
            });
          } catch (error) {
            console.error("Error updating global block:", error);
          }
        }
      }
    }, 1500);
  };

  const resetQuiz = () => {
    setIsPlaying(false);
  };

  const isGloballyBlocked = globalBlockedUntil !== null && Date.now() < globalBlockedUntil;

  return (
    <div className="bg-white/5 border border-brand-accent/30 rounded-2xl p-6 relative mt-8 lg:mt-12 overflow-hidden shadow-[0_0_30px_rgba(192,38,211,0.1)]">
      <div className="absolute -top-10 -right-10 text-brand-accent/10">
        <Trophy className="w-40 h-40" />
      </div>

      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {!isPlaying ? (
            <motion.div
              key="intro"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-start gap-4"
            >
              {isGloballyBlocked ? (
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <Clock className="w-8 h-8 text-yellow-400" />
                    <h3 className="text-lg font-bold uppercase tracking-widest text-white">Concours en pause globale</h3>
                  </div>
                  <p className="text-white/70 text-sm">
                    Quelqu'un a déjà remporté le prix ! Par respect pour la compétition, le concours est suspendu pour tous pendant 3 jours. Il reprendra le {new Date(globalBlockedUntil!).toLocaleDateString()}.
                  </p>
                  <div className="bg-black/40 p-4 rounded-xl border border-white/10 mt-2 w-full">
                    <p className="text-xs text-white/50 mb-1 uppercase tracking-widest">Votre code restera le même :</p>
                    <p className="text-xl font-mono text-brand-accent">{participantCode}</p>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3">
                    <Trophy className="w-6 h-6 text-brand-accent" />
                    <h3 className="text-lg font-bold uppercase tracking-widest text-white">Concours RDC & Innovation</h3>
                  </div>
                  <p className="text-white/70 text-sm mb-2 max-w-md">
                    Testez vos connaissances sur la culture générale de la RDC, le développement durable et l'innovation locale. Obtenez 3 bonnes réponses en moins de 1m20 pour gagner <span className="text-brand-accent font-bold">5 Go d'internet</span> !
                  </p>
                  <div className="bg-white/5 px-4 py-2 rounded-lg mb-2">
                    <p className="text-xs text-white/50 uppercase tracking-widest mb-1">Votre Code Participant</p>
                    <p className="font-mono text-white/90 text-sm bg-black/40 px-2 py-1 rounded inline-block border border-white/10">
                      {participantCode || "Génération..."}
                    </p>
                  </div>
                  <button
                    onClick={startQuiz}
                    className="btn-blue-gradient px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest text-white hover:scale-105 transition-transform mt-2"
                  >
                    Participer au concours
                  </button>
                </>
              )}
            </motion.div>
          ) : showResult ? (
            <motion.div
              key="result"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center text-center gap-4 py-4"
            >
              <h3 className="text-2xl font-bold uppercase tracking-widest text-white mb-2">Résultat</h3>
              <div className="text-5xl font-display font-black text-brand-accent mb-2">
                {score} / 3
              </div>
              
              {timeLeft <= 0 && score < 3 && (
                <div className="flex items-center gap-2 text-red-400 mb-2">
                  <AlertTriangle className="w-5 h-5" />
                  <span className="font-bold">Temps écoulé !</span>
                </div>
              )}

              {score === 3 ? (
                <div className="flex flex-col items-center">
                  <Gift className="w-12 h-12 text-brand-accent mb-4" />
                  <p className="text-green-400 font-bold mb-4">Félicitations ! Vous avez gagné 5Go d'internet ! 🎉</p>
                  <div className="bg-black/40 p-4 rounded-xl border border-white/10 w-full text-center my-2">
                    <p className="text-xs text-white/50 mb-1 uppercase tracking-widest">Prenez une capture d'écran de ce code</p>
                    <p className="text-2xl font-mono text-brand-accent tracking-widest">{participantCode}</p>
                  </div>
                  <p className="text-white/70 text-sm">
                    Le concours est maintenant terminé pour tout le monde pendant 3 jours grâce à votre victoire !
                  </p>
                </div>
              ) : (
                <p className="text-white/70 mt-2">
                  {score >= 1 ? "Bien joué ! Mais il faut 3 bonnes réponses pour gagner les 5Go. Réessayez !" : 
                   "Oups ! Réessayez pour tenter de remporter les 5Go d'internet."}
                </p>
              )}

              <button
                onClick={resetQuiz}
                className="mt-4 border border-white/20 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest text-white hover:bg-white/10 transition-colors"
              >
                Retour
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full"
            >
              <div className="flex justify-between items-center mb-6">
                <div className="flex flex-col">
                  <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">Question {currentQIndex + 1}/3</span>
                  <div className={`mt-1 flex items-center gap-2 ${timeLeft < 20 ? 'text-red-400' : 'text-white/60'}`}>
                    <Clock className="w-3 h-3" />
                    <span className="text-[10px] font-mono">{Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</span>
                  </div>
                </div>
                <span className="text-xs text-white/50">Score: {score}</span>
              </div>
              
              <h4 className="text-lg font-medium text-white mb-6">
                {questions[currentQIndex]?.text}
              </h4>
              
              <div className="flex flex-col gap-3">
                {questions[currentQIndex]?.options.map((opt, i) => {
                  const isSelected = selectedAnswer === i;
                  const isCorrect = i === questions[currentQIndex].correctAnswer;
                  
                  let btnClass = "border border-white/10 bg-black/40 hover:bg-white/5 text-white/80";
                  if (selectedAnswer !== null) {
                    if (isCorrect) {
                      btnClass = "border-green-500/50 bg-green-500/20 text-green-400";
                    } else if (isSelected) {
                      btnClass = "border-red-500/50 bg-red-500/20 text-red-400";
                    } else {
                      btnClass = "border-white/5 bg-transparent opacity-50";
                    }
                  }

                  return (
                    <button
                      key={i}
                      disabled={selectedAnswer !== null}
                      onClick={() => handleAnswer(i)}
                      className={`text-left p-4 rounded-xl text-sm transition-all duration-300 flex justify-between items-center ${btnClass}`}
                    >
                      {opt}
                      {selectedAnswer !== null && isCorrect && <CheckCircle className="w-5 h-5 text-green-400" />}
                      {selectedAnswer !== null && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-red-400" />}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
