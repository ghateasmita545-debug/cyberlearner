/**
 * Lesson content for CyberTech.
 * Keep lesson content separate from UI components.
 * Add more lessons here as the curriculum is designed.
 */
export const lessons = [
  {
    id: 'lesson-1-1',
    levelId: 'level-1',
    order: 1,
    title: 'What Is Cybersecurity?',
    objective: 'Understand what cybersecurity means and why it protects people and systems.',
    estimatedMinutes: 5,
    content: [
      'Cybersecurity is the practice of protecting computers, networks, devices, and data from digital attacks and unauthorized access.',
      'It helps keep personal information safe, prevents misuse of systems, and supports trust in the digital world.',
      'As you learn more, you will build the skills to recognize risks and make safer choices online.',
    ],
    keyTakeaways: [
      'Cybersecurity protects systems and information.',
      'It matters for individuals, businesses, and communities.',
      'Learning the basics is the first step toward strong digital defense.',
    ],
  },
  {
    id: 'lesson-1-2',
    levelId: 'level-1',
    order: 2,
    title: 'Why Online Safety Matters',
    objective: 'Learn why everyday digital habits can affect your security.',
    estimatedMinutes: 4,
    content: [
      'Many daily activities happen online, including communication, school, banking, and entertainment.',
      'Small actions like using strong passwords and spotting suspicious messages can prevent big problems.',
    ],
    keyTakeaways: [
      'Everyday online choices affect security.',
      'Good habits reduce risk.',
    ],
  },
]

export function getLessonsByLevel(levelId) {
  return lessons.filter((lesson) => lesson.levelId === levelId)
}
