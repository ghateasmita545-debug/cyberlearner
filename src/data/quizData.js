/**
 * Quiz data for CyberTech lessons/levels.
 * Questions are stored separately from UI so content can grow over time.
 *
 * Question XP is the actual reward source. Level xpReward/milestoneXP describe
 * the target, not an extra bonus credited on top of answered questions.
 *
 * Question IDs, correctOptionId values, and xpReward values are stable because
 * the progress system depends on them. Wording and hints are educational only.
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
        prompt: 'You are choosing which details to protect online. Which group best matches what cybersecurity helps protect?',
        options: [
          { id: 'a', text: 'Only files stored on a school computer' },
          { id: 'b', text: 'Accounts, devices, messages, and personal information' },
          { id: 'c', text: 'Only passwords written on paper' },
          { id: 'd', text: 'Only websites that ask for a password' },
        ],
        correctOptionId: 'b',
        explanation: 'Cybersecurity protects accounts, devices, messages, files, and information from misuse. It applies to everyday digital life, not just one kind of file.',
        hint: 'Think about the digital things you use every day, not just one device or one website.',
        xpReward: 20,
      },
      {
        id: 'q1-2',
        prompt: 'A new online group asks for one detail to "verify" you. Which detail should stay private?',
        options: [
          { id: 'a', text: 'Your password' },
          { id: 'b', text: 'A favorite book genre' },
          { id: 'c', text: 'A public team name' },
          { id: 'd', text: 'A local news headline' },
        ],
        correctOptionId: 'a',
        explanation: 'A password unlocks your account, so it must stay private. Hobbies and public details are not account keys.',
        hint: 'Ask which detail could let someone sign in as you. A password does exactly that.',
        xpReward: 20,
      },
      {
        id: 'q1-3',
        prompt: 'You want to open a school website from your tablet. Which tool do you use to find and view the page?',
        options: [
          { id: 'a', text: 'A download folder' },
          { id: 'b', text: 'A web browser' },
          { id: 'c', text: 'A printer' },
          { id: 'd', text: 'A password manager' },
        ],
        correctOptionId: 'b',
        explanation: 'A browser such as Chrome or Edge sends the request and displays the webpage. A password manager stores logins but does not open pages.',
        hint: 'Picture the app where you type a website address and press enter.',
        xpReward: 20,
      },
      {
        id: 'q1-4',
        prompt: 'A new online game asks for details before you can play. Which request is safest to decline?',
        options: [
          { id: 'a', text: 'A nickname you use only in the game' },
          { id: 'b', text: 'Your home address and phone number' },
          { id: 'c', text: 'A favorite in-game color' },
          { id: 'd', text: 'A username you created for the game' },
        ],
        correctOptionId: 'b',
        explanation: 'A game does not need your home address or phone number. Private details should not be shared with strangers online.',
        hint: 'Ask whether the detail helps someone contact or identify you in real life.',
        xpReward: 20,
      },
      {
        id: 'q1-5',
        prompt: 'You are making a password for an important account. Which choice gives the best protection?',
        options: [
          { id: 'a', text: 'Your birthday because it is easy to remember' },
          { id: 'b', text: 'The same password you use for school' },
          { id: 'c', text: 'A long phrase you have not used anywhere else' },
          { id: 'd', text: 'A short code you tell a friend' },
        ],
        correctOptionId: 'c',
        explanation: 'A long unique phrase is harder to guess and does not put other accounts at risk. Avoid personal details, reuse, and sharing.',
        hint: 'Good passwords are long, unique, and private. One account should not depend on another account\'s password.',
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
        prompt: 'You type a website address and the page appears. What happened between your browser and the website\'s server?',
        options: [
          { id: 'a', text: 'Your browser requested the page and the server sent it back' },
          { id: 'b', text: 'The browser saved the page on the server and deleted the original' },
          { id: 'c', text: 'The server guessed the address and sent it to every device' },
          { id: 'd', text: 'The internet copied the page before you asked for it' },
        ],
        correctOptionId: 'a',
        explanation: 'Your browser sends a request to the server, and the server sends a response back. That response becomes the webpage you see.',
        hint: 'One side asks and the other side answers. The request comes from you.',
        xpReward: 30,
      },
      {
        id: 'q2-2',
        prompt: 'You are about to enter information on a website. The browser shows that the connection uses HTTPS. What does this mainly help protect?',
        options: [
          { id: 'a', text: 'It proves the website owner is honest' },
          { id: 'b', text: 'It protects the connection while your information travels' },
          { id: 'c', text: 'It removes the need for a password' },
          { id: 'd', text: 'It guarantees the site will never ask for personal details' },
        ],
        correctOptionId: 'b',
        explanation: 'HTTPS encrypts the connection so information is harder to read while it travels. A lock does not prove the site is honest, so still check the domain name.',
        hint: 'Encryption protects the trip, not the honesty of the destination.',
        xpReward: 30,
      },
      {
        id: 'q2-3',
        prompt: 'A message says your package could not be delivered and includes a link. Which clue should make you check the link carefully?',
        options: [
          { id: 'a', text: 'The message uses your first name' },
          { id: 'b', text: 'The link\'s domain name is slightly misspelled' },
          { id: 'c', text: 'The message includes a tracking number' },
          { id: 'd', text: 'The message was received during the day' },
        ],
        correctOptionId: 'b',
        explanation: 'A misspelled domain can imitate a real company. Check the address carefully and visit the company through a trusted site instead of the link.',
        hint: 'Look at the address, not just the words written in the message.',
        xpReward: 30,
      },
      {
        id: 'q2-4',
        prompt: 'An unexpected message says your account will close in 10 minutes and gives a sign-in link. What is the safest first step?',
        options: [
          { id: 'a', text: 'Sign in quickly to keep the account' },
          { id: 'b', text: 'Forward the message to classmates' },
          { id: 'c', text: 'Pause and check the source through a trusted site' },
          { id: 'd', text: 'Download the attachment to see the details' },
        ],
        correctOptionId: 'c',
        explanation: 'Urgency is a common warning sign. Pausing and using a trusted site helps you avoid a fake login page.',
        hint: 'Pressure to act fast is a clue to slow down and check, not to click quickly.',
        xpReward: 30,
      },
      {
        id: 'q2-5',
        prompt: 'You want to browse more safely on a shared computer. Which habit helps most?',
        options: [
          { id: 'a', text: 'Stay logged in so you can return quickly' },
          { id: 'b', text: 'Accept every update pop-up without reading it' },
          { id: 'c', text: 'Check the site address, avoid unknown downloads, and log out' },
          { id: 'd', text: 'Use the same password for every site you visit' },
        ],
        correctOptionId: 'c',
        explanation: 'Checking addresses, avoiding downloads you did not request, and logging out on shared devices are simple habits that protect your account.',
        hint: 'Choose the habit that reduces risk for both your information and the next person using the device.',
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
        prompt: 'Your tablet, router, and school laptop work together to share an internet connection. What is this group called?',
        options: [
          { id: 'a', text: 'A network' },
          { id: 'b', text: 'A browser tab' },
          { id: 'c', text: 'A single server' },
          { id: 'd', text: 'A firewall rule' },
        ],
        correctOptionId: 'a',
        explanation: 'A network is a group of connected devices that can share information. Your router is part of the local network path.',
        hint: 'Think about connected devices, not one device or one rule.',
        xpReward: 40,
      },
      {
        id: 'q3-2',
        prompt: 'Your device asks a website for a page. What does the server do in that exchange?',
        options: [
          { id: 'a', text: 'It waits for your device to become the server' },
          { id: 'b', text: 'It provides the requested page or service' },
          { id: 'c', text: 'It changes your IP address into a password' },
          { id: 'd', text: 'It blocks all traffic from your device' },
        ],
        correctOptionId: 'b',
        explanation: 'The client asks and the server answers. The server provides the page or service your device requested.',
        hint: 'One side asks, the other side answers. Your device is the one asking.',
        xpReward: 40,
      },
      {
        id: 'q3-3',
        prompt: 'Two devices on a network need to exchange a message. What helps the network know which device should receive it?',
        options: [
          { id: 'a', text: 'An IP address' },
          { id: 'b', text: 'A port number alone' },
          { id: 'c', text: 'A username' },
          { id: 'd', text: 'A download speed' },
        ],
        correctOptionId: 'a',
        explanation: 'An IP address identifies the device or connection on the network. A port number then helps reach the right service on that device.',
        hint: 'It works like a delivery address for devices.',
        xpReward: 40,
      },
      {
        id: 'q3-4',
        prompt: 'A device has one IP address but runs several services. What helps traffic reach the correct service?',
        options: [
          { id: 'a', text: 'A port number, like a numbered door' },
          { id: 'b', text: 'A different IP address for every file' },
          { id: 'c', text: 'A slower internet connection' },
          { id: 'd', text: 'A hidden folder on the device' },
        ],
        correctOptionId: 'a',
        explanation: 'The IP address finds the device and the port finds the service, like using the right door in the right building.',
        hint: 'IP = which device, port = which service.',
        xpReward: 40,
      },
      {
        id: 'q3-5',
        prompt: 'A home router sees an unknown incoming connection trying to reach a device. What is the safer defensive action?',
        options: [
          { id: 'a', text: 'Block or check it against firewall rules' },
          { id: 'b', text: 'Allow it automatically because it came in' },
          { id: 'c', text: 'Ignore it and keep using the device normally' },
          { id: 'd', text: 'Share the connection with a neighbor' },
        ],
        correctOptionId: 'a',
        explanation: 'Firewalls check traffic against rules. Unknown incoming traffic should be treated carefully instead of allowed automatically.',
        hint: 'Expected traffic you requested is usually allowed; unknown traffic is checked or blocked.',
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
        prompt: 'A message says your account needs urgent verification and links to a login page that looks almost real. What is this most likely?',
        options: [
          { id: 'a', text: 'Phishing' },
          { id: 'b', text: 'A software update' },
          { id: 'c', text: 'A password manager' },
          { id: 'd', text: 'A firewall rule' },
        ],
        correctOptionId: 'a',
        explanation: 'Phishing uses fake messages or pages to trick people into sharing information. Urgency and a login link are common clues.',
        hint: 'It is a trick that targets your trust, not a tool that protects you.',
        xpReward: 50,
      },
      {
        id: 'q4-2',
        prompt: 'You notice a suspicious pop-up asking you to install a file you did not request. What is the safest first step?',
        options: [
          { id: 'a', text: 'Install it to see what it does' },
          { id: 'b', text: 'Stop and close the pop-up without installing' },
          { id: 'c', text: 'Send it to friends to ask what they think' },
          { id: 'd', text: 'Enter your password to confirm it is safe' },
        ],
        correctOptionId: 'b',
        explanation: 'Unknown downloads can be harmful. Closing the pop-up avoids the unsafe action, and you can ask a trusted person if you are unsure.',
        hint: 'The safest first move is to stop the suspicious action, not test it.',
        xpReward: 50,
      },
      {
        id: 'q4-3',
        prompt: 'Someone calls claiming to be from a trusted company, then pressures you to share a code from your device. What is this an example of?',
        options: [
          { id: 'a', text: 'Social engineering' },
          { id: 'b', text: 'A normal software update' },
          { id: 'c', text: 'A safe password reset' },
          { id: 'd', text: 'A firewall check' },
        ],
        correctOptionId: 'a',
        explanation: 'Social engineering is when someone tricks or pressures a person into giving information or access. A real company should not rush you to share codes.',
        hint: 'It targets people and trust, not just computers.',
        xpReward: 50,
      },
      {
        id: 'q4-4',
        prompt: 'You are reviewing your account safety. Which set of habits gives the strongest everyday defense?',
        options: [
          { id: 'a', text: 'One password for everything and no updates' },
          { id: 'b', text: 'Shared passwords and skipping safety checks' },
          { id: 'c', text: 'Long unique passwords, MFA when available, and timely updates' },
          { id: 'd', text: 'Old software and ignoring suspicious messages' },
        ],
        correctOptionId: 'c',
        explanation: 'Strong unique passwords protect each account, MFA adds another check, and updates fix known problems. Together they reduce everyday risk.',
        hint: 'Choose the option that protects accounts and keeps software fixed.',
        xpReward: 50,
      },
      {
        id: 'q4-5',
        prompt: 'You clicked a suspicious link by mistake and entered your password. What should you do next?',
        options: [
          { id: 'a', text: 'Hide it and wait to see if something happens' },
          { id: 'b', text: 'Stop, ask a trusted person for help, and secure/report the account' },
          { id: 'c', text: 'Click more links to confirm the page is real' },
          { id: 'd', text: 'Post the link publicly so others can see it' },
        ],
        correctOptionId: 'b',
        explanation: 'Stopping, getting help, securing the affected account, and reporting the problem are safe defensive steps. Hiding mistakes can let them grow.',
        hint: 'Getting help is better than hiding the problem or clicking more.',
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
