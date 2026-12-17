/**
 * Quiz data for CyberTech lessons/levels.
 * Questions are stored separately from UI so content can grow over time.
 */
export const quizzes = [
  {
    id: 'quiz-level-1',
    levelId: 'level-1',
    title: 'Cyber Explorer Checkpoint',
    passingScore: 1,
    xpPerCorrect: 25,
    questions: [
      {
        id: 'q1',
        prompt: 'What is the main goal of cybersecurity?',
        options: [
          { id: 'a', text: 'To make computers run slower' },
          { id: 'b', text: 'To protect systems and data from digital threats' },
          { id: 'c', text: 'To remove all internet access' },
          { id: 'd', text: 'To make games harder to play' },
        ],
        correctOptionId: 'b',
        explanation:
          'Cybersecurity focuses on protecting devices, networks, systems, and data from attacks or unauthorized access.',
      },
      {
        id: 'q2',
        prompt: 'Which action is a good online safety habit?',
        options: [
          { id: 'a', text: 'Using the same password everywhere' },
          { id: 'b', text: 'Sharing passwords with friends' },
          { id: 'c', text: 'Using strong, unique passwords' },
          { id: 'd', text: 'Ignoring suspicious messages without reporting them' },
        ],
        correctOptionId: 'c',
        explanation:
          'Strong, unique passwords make it harder for attackers to access your accounts.',
      },
    ],
  },
]

export function getQuizByLevel(levelId) {
  return quizzes.find((quiz) => quiz.levelId === levelId) || null
}
