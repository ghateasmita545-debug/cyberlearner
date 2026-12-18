/**
 * Final checkpoint quizzes for CyberTech Tier 1.
 * Questions are stored separately from lessons so the Learn page can keep the
 * final quiz distinct from lesson checkpoints and hands-on activities.
 *
 * Question XP is the actual reward source. Level xpReward/milestoneXP describe
 * the target, not an extra bonus credited on top of answered questions.
 *
 * Question IDs, correctOptionId values, and xpReward values are stable because
 * the progress system depends on them. Wording and hints are educational only.
 * Levels 5-16 intentionally have no quiz yet.
 */

export const quizzes = [
  {
    id: 'quiz-level-1',
    levelId: 'level-1',
    title: 'Computer & Internet Checkpoint',
    passingScore: 5,
    xpPerCorrect: 20,
    questions: [
      {
        id: 'q1-1',
        prompt: 'You type a web address and the page appears. Which sequence best explains what happened?',
        options: [
          { id: 'a', text: 'The server guessed the address and pushed a page to your device' },
          { id: 'b', text: 'Your browser sent a request, the server replied, and the browser displayed the response' },
          { id: 'c', text: 'DNS created the page inside your browser' },
          { id: 'd', text: 'The internet chose a random page that matched the words' },
        ],
        correctOptionId: 'b',
        explanation: 'A browser asks for a named resource and a server answers. DNS may help find the address, but it does not create the page.',
        hint: 'One side asks and the other answers. Which side is your browser?',
        xpReward: 20,
      },
      {
        id: 'q1-2',
        prompt: 'ping to a website replies quickly. What can you safely conclude?',
        options: [
          { id: 'a', text: 'The website is legitimate and safe for passwords' },
          { id: 'b', text: 'The site uses HTTPS correctly' },
          { id: 'c', text: 'Your device can reach that address right now' },
          { id: 'd', text: 'The website has no vulnerabilities' },
        ],
        correctOptionId: 'c',
        explanation: 'ping only reports reachability and reply time. A fake site can answer ping just as easily as a real one.',
        hint: 'Think about the difference between reaching an address and trusting who owns it.',
        xpReward: 20,
      },
      {
        id: 'q1-3',
        prompt: 'A message links to "examp1e.com". You expected "example.com". What is the best next step?',
        options: [
          { id: 'a', text: 'Open it — the lock icon will catch any problem' },
          { id: 'b', text: 'Avoid the link and open the service from a bookmark or typed address' },
          { id: 'c', text: 'Open it and judge by how polished the page looks' },
          { id: 'd', text: 'Use nslookup and then sign in anyway' },
        ],
        correctOptionId: 'b',
        explanation: 'A lookalike name can resolve to a fake server. The lock only protects the connection, not the spelling of the name.',
        hint: 'DNS will faithfully resolve whatever name you give it. Did you intend this name?',
        xpReward: 20,
      },
      {
        id: 'q1-4',
        prompt: 'DevTools shows a login form submitted over http:// instead of https://. What should you do?',
        options: [
          { id: 'a', text: 'Enter your password — HTTP and HTTPS are only labels' },
          { id: 'b', text: 'Refresh until the label changes' },
          { id: 'c', text: 'Stop and use the correct HTTPS address from a trusted source' },
          { id: 'd', text: 'Clear the browser history and continue' },
        ],
        correctOptionId: 'c',
        explanation: 'Plain HTTP does not protect data on its way to the server. Use the correct HTTPS address before entering anything private.',
        hint: 'Think about what protects information while it travels.',
        xpReward: 20,
      },
      {
        id: 'q1-5',
        prompt: 'A browser shows a lock icon. Which statement is accurate?',
        options: [
          { id: 'a', text: 'The connection is encrypted, but you still need to check the site name' },
          { id: 'b', text: 'The site is guaranteed to be honest' },
          { id: 'c', text: 'The site cannot contain harmful links' },
          { id: 'd', text: 'DNS has verified the company that owns the site' },
        ],
        correctOptionId: 'a',
        explanation: 'The lock shows encryption to whatever address was reached. It does not prove ownership, honesty, or safety of content.',
        hint: 'Does the lock protect the path or prove the destination?',
        xpReward: 20,
      },
    ],
  },

  {
    id: 'quiz-level-2',
    levelId: 'level-2',
    title: 'Stay Safe Checkpoint',
    passingScore: 5,
    xpPerCorrect: 30,
    questions: [
      {
        id: 'q2-1',
        prompt: 'A game site you use leaks passwords. Which habit limits the damage to your other accounts?',
        options: [
          { id: 'a', text: 'Using one long password everywhere' },
          { id: 'b', text: 'Using a unique password for each account' },
          { id: 'c', text: 'Writing the same password on paper at your desk' },
          { id: 'd', text: 'Shortening passwords so they are easier to type' },
        ],
        correctOptionId: 'b',
        explanation: 'Uniqueness contains the leak. Reuse lets one exposed password unlock several accounts.',
        hint: 'What happens to the other accounts if one password leaks?',
        xpReward: 30,
      },
      {
        id: 'q2-2',
        prompt: 'Someone steals your password but your account has MFA enabled. What is the most likely result?',
        options: [
          { id: 'a', text: 'They can sign in because MFA is only a suggestion' },
          { id: 'b', text: 'They still need the second proof, such as your phone or app code' },
          { id: 'c', text: 'MFA deletes the stolen password automatically' },
          { id: 'd', text: 'MFA tells the attacker the correct code' },
        ],
        correctOptionId: 'b',
        explanation: 'MFA adds a second proof. A stolen password alone is not enough to finish the login.',
        hint: 'Which factor does the attacker not have?',
        xpReward: 30,
      },
      {
        id: 'q2-3',
        prompt: 'A caller says your refund is ready and asks you to read out the six-digit code you just received. What should you do?',
        options: [
          { id: 'a', text: 'Read it out so the refund completes' },
          { id: 'b', text: 'Read it only if the caller knows your full name' },
          { id: 'c', text: 'End the call and check through the service\'s official app' },
          { id: 'd', text: 'Type the code into a link the caller sends' },
        ],
        correctOptionId: 'c',
        explanation: 'An OTP is meant for you. A real refund never needs you to share it with a caller.',
        hint: 'Who is that code designed to prove the identity of?',
        xpReward: 30,
      },
      {
        id: 'q2-4',
        prompt: 'An unexpected email says your account closes soon and includes a sign-in link. Which check is most useful first?',
        options: [
          { id: 'a', text: 'Admire the logo and formatting' },
          { id: 'b', text: 'Compare the link\'s domain with the real service name' },
          { id: 'c', text: 'Check whether the message uses your first name' },
          { id: 'd', text: 'Reply to ask if it is real' },
        ],
        correctOptionId: 'b',
        explanation: 'Lookalike domains are a core phishing technique. The domain is more revealing than logos or personalisation.',
        hint: 'Where does the link actually take you?',
        xpReward: 30,
      },
      {
        id: 'q2-5',
        prompt: 'A quiz asks for your home address and phone number to "personalise" results. What is the safest choice?',
        options: [
          { id: 'a', text: 'Enter them — quizzes always need real details' },
          { id: 'b', text: 'Skip details that are not genuinely needed' },
          { id: 'c', text: 'Enter them but use a fake name' },
          { id: 'd', text: 'Share them only if the quiz looks official' },
        ],
        correctOptionId: 'b',
        explanation: 'Extra personal details help others build a profile about you. Share only what the task truly needs.',
        hint: 'Does a quiz need to know where you live?',
        xpReward: 30,
      },
    ],
  },

  {
    id: 'quiz-level-3',
    levelId: 'level-3',
    title: 'Networking Checkpoint',
    passingScore: 5,
    xpPerCorrect: 40,
    questions: [
      {
        id: 'q3-1',
        prompt: 'A laptop and a printer share the same local network, and each has a different local address. Which service most likely assigned those addresses?',
        options: [
          { id: 'a', text: 'DNS' },
          { id: 'b', text: 'DHCP' },
          { id: 'c', text: 'A VPN' },
          { id: 'd', text: 'A port' },
        ],
        correctOptionId: 'b',
        explanation: 'DHCP automatically assigns local addresses when devices join a network.',
        hint: 'Which helper hands out addresses?',
        xpReward: 40,
      },
      {
        id: 'q3-2',
        prompt: 'One device runs a website and a game service at the same time, using a single IP address. What keeps the two kinds of traffic apart?',
        options: [
          { id: 'a', text: 'Port numbers used with the IP address' },
          { id: 'b', text: 'A different subnet for every app' },
          { id: 'c', text: 'A faster connection for one app' },
          { id: 'd', text: 'The browser home page' },
        ],
        correctOptionId: 'a',
        explanation: 'The IP finds the device and a port identifies the service on that device.',
        hint: 'IP = which device. What identifies which service?',
        xpReward: 40,
      },
      {
        id: 'q3-3',
        prompt: 'A school separates students, teachers, and guests into different address groups. What is the main benefit of this subnetting?',
        options: [
          { id: 'a', text: 'It makes every password longer' },
          { id: 'b', text: 'It limits what each group can reach and contain problems' },
          { id: 'c', text: 'It removes the need for a firewall' },
          { id: 'd', text: 'It guarantees HTTPS on all pages' },
        ],
        correctOptionId: 'b',
        explanation: 'Dividing a network into groups helps control access and contain issues to one area.',
        hint: 'Think about separation, not encryption.',
        xpReward: 40,
      },
      {
        id: 'q3-4',
        prompt: 'Using public Wi-Fi, you connect through a VPN. Which statement is accurate?',
        options: [
          { id: 'a', text: 'The VPN makes every website you visit trustworthy' },
          { id: 'b', text: 'The VPN replaces HTTPS entirely' },
          { id: 'c', text: 'The VPN protects traffic on the path, but you still check the site address' },
          { id: 'd', text: 'The VPN hides all personal details from every service' },
        ],
        correctOptionId: 'c',
        explanation: 'A VPN creates a protected path to a trusted server. It does not verify the destination or replace HTTPS.',
        hint: 'Does a tunnel protect the route or prove the destination?',
        xpReward: 40,
      },
      {
        id: 'q3-5',
        prompt: 'A firewall sees expected traffic you requested to a trusted HTTPS site and also an unknown incoming connection. Which is safer to allow by default?',
        options: [
          { id: 'a', text: 'The expected request to the trusted site' },
          { id: 'b', text: 'The unknown incoming connection' },
          { id: 'c', text: 'Both, because firewalls only record traffic' },
          { id: 'd', text: 'Neither, because firewalls block all traffic' },
        ],
        correctOptionId: 'a',
        explanation: 'Expected traffic you started is usually allowed; unexpected incoming connections should be checked or blocked.',
        hint: 'Think about which conversation your device started.',
        xpReward: 40,
      },
    ],
  },

  {
    id: 'quiz-level-4',
    levelId: 'level-4',
    title: 'Linux & Windows Checkpoint',
    passingScore: 5,
    xpPerCorrect: 50,
    questions: [
      {
        id: 'q4-1',
        prompt: 'In a legal practice folder, you want to see which files exist before doing anything else. Which command is a safe first step?',
        options: [
          { id: 'a', text: 'A command that deletes all files' },
          { id: 'b', text: 'ls — list files and folders' },
          { id: 'c', text: 'A command that changes permissions everywhere' },
          { id: 'd', text: 'A command that shuts the computer down' },
        ],
        correctOptionId: 'b',
        explanation: 'ls is read-only and shows what is present. Starting with read-only commands is a safe lab habit.',
        hint: 'Which option does not change anything?',
        xpReward: 50,
      },
      {
        id: 'q4-2',
        prompt: 'A tool asks for permission to read, write, and run everything on your device just to open one document. What is the safest response?',
        options: [
          { id: 'a', text: 'Grant full access to avoid future prompts' },
          { id: 'b', text: 'Give only the access the task needs, or use a safer method' },
          { id: 'c', text: 'Grant access permanently but only on weekdays' },
          { id: 'd', text: 'Accept — permissions do not affect risk' },
        ],
        correctOptionId: 'b',
        explanation: 'Least privilege limits the harm a mistake or malicious tool can cause.',
        hint: 'What is the minimum access this task actually requires?',
        xpReward: 50,
      },
      {
        id: 'q4-3',
        prompt: 'An unusual sign-in appears in a system record. Which statement about logs is accurate?',
        options: [
          { id: 'a', text: 'A log entry is evidence to investigate, not a final answer by itself' },
          { id: 'b', text: 'Logs automatically prevent sign-ins' },
          { id: 'c', text: 'Logs delete themselves when a login is valid' },
          { id: 'd', text: 'Logs only store passwords' },
        ],
        correctOptionId: 'a',
        explanation: 'Logs record what happened and when. Defenders investigate them rather than assuming one line tells the whole story.',
        hint: 'Is a record the same as proof of what really happened?',
        xpReward: 50,
      },
      {
        id: 'q4-4',
        prompt: 'In an organisation, many users need different access to shared files. Which feature helps manage that centrally?',
        options: [
          { id: 'a', text: 'A local text file on each computer' },
          { id: 'b', text: 'Active Directory groups' },
          { id: 'c', text: 'Changing the browser home page' },
          { id: 'd', text: 'Clearing the log files' },
        ],
        correctOptionId: 'b',
        explanation: 'Active Directory manages users and groups centrally so access can be controlled consistently.',
        hint: 'Where do organisations manage accounts and groups?',
        xpReward: 50,
      },
      {
        id: 'q4-5',
        prompt: 'You want to try a command you found online on a computer that is not yours and is not part of a lab. What should you do?',
        options: [
          { id: 'a', text: 'Run it — curiosity is a good reason' },
          { id: 'b', text: 'Run it only after everyone leaves' },
          { id: 'c', text: 'Ask for an authorised practice environment instead' },
          { id: 'd', text: 'Run it and hide the results' },
        ],
        correctOptionId: 'c',
        explanation: 'Practice only where you have permission. A legal, guided lab keeps learning safe and responsible.',
        hint: 'Do you have permission to use that system?',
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
