export interface Question {
  id: string;
  text: string;
  type: 'yesno' | 'slider';
  narrative?: string;
}

export interface QuizResult {
  score: number;
  category: string;
  title: string;
  description: string;
  advice: string;
  color: string;
}

export const quizQuestions: Question[] = [
  {
    id: 'q1',
    text: 'Do you still have their contact info saved in your phone?',
    type: 'yesno',
    narrative: 'The first test: are they still in your digital life?'
  },
  {
    id: 'q2',
    text: 'How much does it hurt when you see them with someone new?',
    type: 'slider',
    narrative: 'Rate the pain on the jealousy scale'
  },
  {
    id: 'q3',
    text: 'Do you find yourself checking their social media?',
    type: 'yesno',
    narrative: 'Digital stalking is a love language, right?'
  },
  {
    id: 'q4',
    text: 'How often do you think about them?',
    type: 'slider',
    narrative: 'Be honest. Multiple times a day? Every hour? All the time?'
  },
  {
    id: 'q5',
    text: 'Would you take them back if they asked?',
    type: 'yesno',
    narrative: 'The ultimate question of hope...'
  },
  {
    id: 'q6',
    text: 'How much have you romanticized the good memories?',
    type: 'slider',
    narrative: 'Selective memory is real'
  },
  {
    id: 'q7',
    text: 'Do you have any of their stuff still in your space?',
    type: 'yesno',
    narrative: 'Physical remnants of the past'
  },
  {
    id: 'q8',
    text: 'How much are you still affected by their presence in your life?',
    type: 'slider',
    narrative: 'Can you move on, or are you stuck?'
  },
  {
    id: 'q9',
    text: 'Have you tried to make them jealous on purpose?',
    type: 'yesno',
    narrative: 'The petty revenge fantasy...'
  },
  {
    id: 'q10',
    text: 'How ready are you to actually move on?',
    type: 'slider',
    narrative: 'Deep down, what does your heart say?'
  }
];

export function calculateResult(responses: Record<string, number>): QuizResult {
  const yesResponses = Object.entries(responses)
    .filter(([id]) => quizQuestions.find(q => q.id === id)?.type === 'yesno')
    .filter(([, value]) => value === 1)
    .length;

  const sliderResponses = Object.entries(responses)
    .filter(([id]) => quizQuestions.find(q => q.id === id)?.type === 'slider')
    .map(([, value]) => value);

  const sliderAverage = sliderResponses.length > 0 
    ? sliderResponses.reduce((a, b) => a + b, 0) / sliderResponses.length 
    : 0;

  // Calculate total score (0-100)
  const yesWeight = (yesResponses / 5) * 100;
  const sliderWeight = sliderAverage * 100;
  const totalScore = Math.round((yesWeight * 0.4 + sliderWeight * 0.6));

  if (totalScore <= 15) {
    return {
      score: totalScore,
      category: 'completely-over-it',
      title: 'Completely Over It',
      description: "You've moved on and you're thriving. The past is in the rearview mirror.",
      advice: "Keep living your best life! You're doing great.",
      color: 'from-teal-400 to-green-400'
    };
  } else if (totalScore <= 35) {
    return {
      score: totalScore,
      category: 'mostly-over-it',
      title: 'Mostly Over It',
      description: "You're on the right track. There are still some lingering feelings, but you're healing.",
      advice: "Keep focusing on yourself and new experiences. You're getting there!",
      color: 'from-cyan-400 to-blue-400'
    };
  } else if (totalScore <= 50) {
    return {
      score: totalScore,
      category: 'neutralish',
      title: 'It\'s Complicated',
      description: "You're in that weird middle ground. Some days you're fine, other days... not so much.",
      advice: "Give it more time. Healing isn't linear, and that's okay.",
      color: 'from-purple-400 to-indigo-400'
    };
  } else if (totalScore <= 70) {
    return {
      score: totalScore,
      category: 'still-hung-up',
      title: 'Still Hung Up',
      description: "You've got some real feelings still floating around. The wound is still pretty fresh.",
      advice: "Take care of yourself. Spend time with people who lift you up. Healing takes time.",
      color: 'from-pink-400 to-rose-400'
    };
  } else {
    return {
      score: totalScore,
      category: 'deeply-hooked',
      title: 'Hopelessly Hung Up',
      description: "You're still very much caught up in this. Time to have a real conversation with yourself about moving forward.",
      advice: "Consider talking to someone you trust. You deserve to heal and find happiness again.",
      color: 'from-red-500 to-orange-500'
    };
  }
}
