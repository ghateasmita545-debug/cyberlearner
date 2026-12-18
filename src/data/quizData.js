/**
 * Quiz data for CyberTech lessons/levels.
 * Questions are stored separately from UI so content can grow over time.
 *
 * Question XP is the actual reward source. Level xpReward/milestoneXP describe
 * the target, not an extra bonus credited on top of answered questions.
 */
export const quizzes = [
  {
    id: 'quiz-level-1',
    levelId: 'level-1',
    title: 'Cyber Explorer Quiz',
    passingScore: 5,
    xpPerCorrect: 20,
    questions: [
      {
        id: 'q1-1',
        prompt: 'What does cybersecurity help protect?',
        options: [
          { id: 'a', text: 'Only video games' },
          { id: 'b', text: 'Digital things like accounts, devices, and information' },
          { id: 'c', text: 'Only paper books' },
          { id: 'd', text: 'Nothing important' },
        ],
        correctOptionId: 'b',
        explanation: 'Cybersecurity protects digital things like phones, accounts, photos, files, and information.',
        hint: 'Think about the things you use online every day.',
        xpReward: 20,
      },
      {
        id: 'q1-2',
        prompt: 'Which one is an example of something that needs protection online?',
        options: [
          { id: 'a', text: 'A password' },
          { id: 'b', text: 'A rock outside' },
          { id: 'c', text: 'An empty box' },
          { id: 'd', text: 'A chalkboard eraser' },
        ],
        correctOptionId: 'a',
        explanation: 'A password protects your account, so it needs to be kept safe and private.',
        hint: 'Which one can help someone get into an account?',
        xpReward: 20,
      },
      {
        id: 'q1-3',
        prompt: 'What is a web browser used for?',
        options: [
          { id: 'a', text: 'To print homework' },
          { id: 'b', text: 'To open and visit websites' },
          { id: 'c', text: 'To make a phone battery bigger' },
          { id: 'd', text: 'To turn off the internet' },
        ],
        correctOptionId: 'b',
        explanation: 'A browser is an app that lets you visit websites on the internet.',
        hint: 'You use it when you want to open a website.',
        xpReward: 20,
      },
      {
        id: 'q1-4',
        prompt: 'Which information should you keep private from strangers online?',
        options: [
          { id: 'a', text: 'Your favorite cartoon' },
          { id: 'b', text: 'Your home address' },
          { id: 'c', text: 'A funny emoji' },
          { id: 'd', text: 'Your favorite color' },
        ],
        correctOptionId: 'b',
        explanation: 'Your home address is personal information. It should not be shared with strangers online.',
        hint: 'Personal information can tell someone who you are or where to find you.',
        xpReward: 20,
      },
      {
        id: 'q1-5',
        prompt: 'What makes a password safer?',
        options: [
          { id: 'a', text: 'Using the same password everywhere' },
          { id: 'b', text: 'Sharing it with a friend' },
          { id: 'c', text: 'Making it long, unique, and private' },
          { id: 'd', text: 'Using "123456" so it is easy' },
        ],
        correctOptionId: 'c',
        explanation: 'A long, unique, private password is harder to guess and helps keep your account safe.',
        hint: 'The safest password is hard to guess and not shared.',
        xpReward: 20,
      },
    ],
  },

  {
    id: 'quiz-level-2',
    levelId: 'level-2',
    title: 'Internet Guardian Checkpoint',
    passingScore: 5,
    xpPerCorrect: 30,
    questions: [
      {
        id: 'q2-1',
        prompt: 'What does a browser do when you visit a website?',
        options: [
          { id: 'a', text: 'It sends a request and shows the webpage response' },
          { id: 'b', text: 'It turns the internet off' },
          { id: 'c', text: 'It deletes the website' },
          { id: 'd', text: 'It only works without a server' },
        ],
        correctOptionId: 'a',
        explanation: 'Your browser sends a request to a server, gets a response back, and shows the webpage.',
        hint: 'Think about the simple flow: browser, server, response, webpage.',
        xpReward: 30,
      },
      {
        id: 'q2-2',
        prompt: 'Which statement about HTTPS is true?',
        options: [
          { id: 'a', text: 'HTTPS means every website is safe to trust' },
          { id: 'b', text: 'HTTPS encrypts the connection, but you should still check the site' },
          { id: 'c', text: 'HTTPS means you never need a password' },
          { id: 'd', text: 'HTTPS only works on games' },
        ],
        correctOptionId: 'b',
        explanation: 'HTTPS protects the connection with encryption, but a fake or unsafe site can still use HTTPS. Always check the domain name.',
        hint: 'The lock helps, but it is not the whole story.',
        xpReward: 30,
      },
      {
        id: 'q2-3',
        prompt: 'Which sign can make a link look suspicious?',
        options: [
          { id: 'a', text: 'A clear, familiar domain name' },
          { id: 'b', text: 'A misspelled or strange-looking domain name' },
          { id: 'c', text: 'Typing the address yourself' },
          { id: 'd', text: 'Using a trusted bookmark' },
        ],
        correctOptionId: 'b',
        explanation: 'Misspelled or strange domain names can be a warning sign. Check the address carefully before clicking.',
        hint: 'Look closely at the website name.',
        xpReward: 30,
      },
      {
        id: 'q2-4',
        prompt: 'What is a safe response to an unexpected "Click now!" message?',
        options: [
          { id: 'a', text: 'Click quickly before it expires' },
          { id: 'b', text: 'Download the attachment right away' },
          { id: 'c', text: 'Pause, check the source, and avoid the link' },
          { id: 'd', text: 'Share it with everyone' },
        ],
        correctOptionId: 'c',
        explanation: 'Urgent unexpected messages can be suspicious. Pause, check the source, and use a trusted way to visit the site.',
        hint: 'Pressure to act fast is often a warning sign.',
        xpReward: 30,
      },
      {
        id: 'q2-5',
        prompt: 'Which is a good safe browsing habit?',
        options: [
          { id: 'a', text: 'Entering passwords on any page that asks' },
          { id: 'b', text: 'Ignoring browser updates' },
          { id: 'c', text: 'Checking the website address and avoiding unknown downloads' },
          { id: 'd', text: 'Staying logged in on shared devices' },
        ],
        correctOptionId: 'c',
        explanation: 'Checking addresses, avoiding unknown downloads, and using trusted sources are simple habits that make browsing safer.',
        hint: 'Choose the option that shows careful checking.',
        xpReward: 30,
      },
    ],
  },
  {
    id: 'quiz-level-3',
    levelId: 'level-3',
    title: 'Network Defender Checkpoint',
    passingScore: 5,
    xpPerCorrect: 40,
    questions: [
      {
        id: 'q3-1',
        prompt: 'What is a network?',
        options: [
          { id: 'a', text: 'A group of connected devices that can share information' },
          { id: 'b', text: 'A single password' },
          { id: 'c', text: 'A type of keyboard' },
          { id: 'd', text: 'A website picture' },
        ],
        correctOptionId: 'a',
        explanation: 'A network connects devices so they can communicate and share information.',
        hint: 'Think about devices connected together.',
        xpReward: 40,
      },
      {
        id: 'q3-2',
        prompt: 'In a basic client-server setup, what does the server do?',
        options: [
          { id: 'a', text: 'It asks for a webpage and never responds' },
          { id: 'b', text: 'It provides a response or service to the client' },
          { id: 'c', text: 'It turns off the router' },
          { id: 'd', text: 'It is only used for drawing' },
        ],
        correctOptionId: 'b',
        explanation: 'The server provides the service or response, and the client is the one asking for it.',
        hint: 'One side asks, the other side answers.',
        xpReward: 40,
      },
      {
        id: 'q3-3',
        prompt: 'What is an IP address used for?',
        options: [
          { id: 'a', text: 'To identify a device or network connection on a network' },
          { id: 'b', text: 'To make a screen brighter' },
          { id: 'c', text: 'To store photos only' },
          { id: 'd', text: 'To replace a password' },
        ],
        correctOptionId: 'a',
        explanation: 'An IP address helps identify where network information should go, like an address for a device on a network.',
        hint: 'It works like a network address.',
        xpReward: 40,
      },
      {
        id: 'q3-4',
        prompt: 'Which analogy best explains a port?',
        options: [
          { id: 'a', text: 'IP address = building address, port = specific door' },
          { id: 'b', text: 'IP address = game, port = player' },
          { id: 'c', text: 'IP address = keyboard, port = mouse' },
          { id: 'd', text: 'IP address = photo, port = camera' },
        ],
        correctOptionId: 'a',
        explanation: 'The IP address helps find the device, and the port helps reach the right service on that device.',
        hint: 'Think about finding the right door in the right building.',
        xpReward: 40,
      },
      {
        id: 'q3-5',
        prompt: 'What does a firewall help do?',
        options: [
          { id: 'a', text: 'Allow or block network traffic based on rules' },
          { id: 'b', text: 'Make every website trustworthy automatically' },
          { id: 'c', text: 'Replace all passwords' },
          { id: 'd', text: 'Stop you from using the internet forever' },
        ],
        correctOptionId: 'a',
        explanation: 'A firewall checks traffic and uses rules to help allow safe traffic and block unwanted traffic.',
        hint: 'Think of a guard checking what can pass.',
        xpReward: 40,
      },
    ],
  },
  {
    id: 'quiz-level-4',
    levelId: 'level-4',
    title: 'Security Apprentice Checkpoint',
    passingScore: 5,
    xpPerCorrect: 50,
    questions: [
      {
        id: 'q4-1',
        prompt: 'What is phishing?',
        options: [
          { id: 'a', text: 'A fake message or page that tries to trick you into sharing information' },
          { id: 'b', text: 'A safe computer update' },
          { id: 'c', text: 'A type of strong password' },
          { id: 'd', text: 'A router setting' },
        ],
        correctOptionId: 'a',
        explanation: 'Phishing uses fake messages or pages to trick people into giving information or taking unsafe actions.',
        hint: 'It is a trick, not a real safety tool.',
        xpReward: 50,
      },
      {
        id: 'q4-2',
        prompt: 'What is the safest first step if something online feels suspicious?',
        options: [
          { id: 'a', text: 'Keep clicking to see what happens' },
          { id: 'b', text: 'Stop and do not continue the suspicious action' },
          { id: 'c', text: 'Share it with everyone' },
          { id: 'd', text: 'Enter your password quickly' },
        ],
        correctOptionId: 'b',
        explanation: 'Stopping helps prevent more harm. Then you can ask a trusted person for help and report it.',
        hint: 'The safest first move is to pause.',
        xpReward: 50,
      },
      {
        id: 'q4-3',
        prompt: 'Which one is an example of social engineering?',
        options: [
          { id: 'a', text: 'Someone pressuring you to share private information' },
          { id: 'b', text: 'Using a screen saver' },
          { id: 'c', text: 'Charging your phone' },
          { id: 'd', text: 'Turning on dark mode' },
        ],
        correctOptionId: 'a',
        explanation: 'Social engineering is when someone tricks or pressures a person into giving information or access.',
        hint: 'It targets people, not just computers.',
        xpReward: 50,
      },
      {
        id: 'q4-4',
        prompt: 'Which habit is a good defense?',
        options: [
          { id: 'a', text: 'Using the same password everywhere' },
          { id: 'b', text: 'Ignoring software updates' },
          { id: 'c', text: 'Using strong unique passwords and MFA when available' },
          { id: 'd', text: 'Opening unknown downloads' },
        ],
        correctOptionId: 'c',
        explanation: 'Strong unique passwords and MFA help protect accounts. Updates and caution also improve safety.',
        hint: 'Pick the option that protects accounts.',
        xpReward: 50,
      },
      {
        id: 'q4-5',
        prompt: 'If you clicked a suspicious link by mistake, what should you do?',
        options: [
          { id: 'a', text: 'Hide it and never tell anyone' },
          { id: 'b', text: 'Stop, ask a trusted person for help, and report/secure as needed' },
          { id: 'c', text: 'Keep clicking to fix it yourself' },
          { id: 'd', text: 'Send the link to others' },
        ],
        correctOptionId: 'b',
        explanation: 'Stopping, asking for help, reporting, and securing affected accounts are safe defensive steps.',
        hint: 'Getting help is better than hiding the problem.',
        xpReward: 50,
      },
    ],
  },
]

export function getQuizByLevel(levelId) {
  return quizzes.find((quiz) => quiz.levelId === levelId) || null
}

export function isQuizCompleted(quizId, completedQuizIds) {
  return completedQuizIds.includes(quizId)
}
