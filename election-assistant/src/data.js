// =============================================
// ALL STATIC DATA & AI KNOWLEDGE BASE
// =============================================

export const THEMES = {
  US:      { primary: '#3B82F6', secondary: '#EF4444', gradient: 'linear-gradient(135deg,#3B82F6,#EF4444)', badge: 'bg-blue-100 text-blue-800', ring: 'ring-blue-400', btn: 'bg-blue-600 hover:bg-blue-700' },
  India:   { primary: '#F97316', secondary: '#22C55E', gradient: 'linear-gradient(135deg,#F97316,#22C55E)', badge: 'bg-orange-100 text-orange-800', ring: 'ring-orange-400', btn: 'bg-orange-500 hover:bg-orange-600' },
  UK:      { primary: '#1D4ED8', secondary: '#DC2626', gradient: 'linear-gradient(135deg,#1D4ED8,#DC2626)', badge: 'bg-blue-100 text-red-800', ring: 'ring-red-400', btn: 'bg-red-600 hover:bg-red-700' },
  Generic: { primary: '#7C3AED', secondary: '#06B6D4', gradient: 'linear-gradient(135deg,#7C3AED,#06B6D4)', badge: 'bg-purple-100 text-purple-800', ring: 'ring-purple-400', btn: 'bg-purple-600 hover:bg-purple-700' },
};

export const COUNTRIES = {
  US: {
    name: 'United States', flag: '🇺🇸',
    stats: [
      { label: 'Eligible Voters', value: '240M+', icon: '👥' },
      { label: 'Electoral Votes', value: '538', icon: '🗳️' },
      { label: 'States', value: '50', icon: '🌎' },
      { label: 'Votes to Win', value: '270', icon: '🏆' },
    ],
    stages: [
      { id: 'reg', emoji: '📝', title: 'Voter Registration', color: '#3B82F6',
        desc: 'Register before the state deadline to get on the voter roll.',
        details: 'Must be 18+ and a US citizen. Deadlines vary — some states allow same-day registration. Visit vote.gov to register online.',
        steps: ['Check eligibility', 'Submit registration form', 'Receive confirmation', 'Check your status before election day'] },
      { id: 'primary', emoji: '🏟️', title: 'Primaries & Caucuses', color: '#8B5CF6',
        desc: 'Each party selects its presidential nominee.',
        details: 'Held Jan–June in election years. Voters choose delegates who then support a candidate at the party\'s national convention.',
        steps: ['Parties announce candidates', 'State primaries/caucuses held', 'Delegates allocated', 'National convention nominates candidate'] },
      { id: 'campaign', emoji: '📣', title: 'General Campaign', color: '#EC4899',
        desc: 'Nominees debate and campaign across swing states.',
        details: 'July–November. Candidates hold rallies, run ads, and participate in Presidential Debates organized by the Commission on Presidential Debates.',
        steps: ['Party conventions', 'VP selection', 'Presidential debates', 'Ground-level canvassing'] },
      { id: 'vote', emoji: '🗳️', title: 'Election Day', color: '#10B981',
        desc: 'First Tuesday after the first Monday in November.',
        details: 'Polls typically open 6am–8pm local time. You can vote early, by mail, or in-person on the day.',
        steps: ['Bring valid ID', 'Find your polling place', 'Cast your ballot', 'Ballot is counted'] },
      { id: 'ec', emoji: '🏛️', title: 'Electoral College', color: '#F59E0B',
        desc: '538 electors cast the official presidential votes.',
        details: 'Each state gets electors equal to its Congressional delegation. Most states are winner-take-all. Electors vote in December.',
        steps: ['States certify results', 'Electors meet in December', 'Congress counts votes in January', 'Winner inaugurated Jan 20'] },
    ],
    facts: [
      { title: 'Winner-Take-All', desc: '48 of 50 states award ALL electoral votes to the popular vote winner.', color: '#3B82F6' },
      { title: 'Swing States', desc: 'States like Pennsylvania, Michigan, and Arizona often decide the election.', color: '#8B5CF6' },
      { title: 'Popular vs. Electoral', desc: 'A candidate can win the presidency while losing the popular vote (happened in 2000 & 2016).', color: '#EC4899' },
      { title: 'Midterm Elections', desc: 'Held every 2 years between presidential elections for Congress seats.', color: '#10B981' },
    ],
    misconceptions: [
      { myth: '❌ "My vote doesn\'t matter"', fact: '✅ In 2000, Florida was decided by just 537 votes!' },
      { myth: '❌ "Election Day is the only day to vote"', fact: '✅ Most states offer early voting or mail-in ballots.' },
    ]
  },
  India: {
    name: 'India', flag: '🇮🇳',
    stats: [
      { label: 'Eligible Voters', value: '970M+', icon: '👥' },
      { label: 'Lok Sabha Seats', value: '543', icon: '🏛️' },
      { label: 'Polling Phases', value: 'Up to 7', icon: '📅' },
      { label: 'Polling Stations', value: '1M+', icon: '🗳️' },
    ],
    stages: [
      { id: 'reg', emoji: '📝', title: 'Voter Registration', color: '#F97316',
        desc: 'Get your EPIC (Voter ID) card from the ECI.',
        details: 'Any citizen aged 18+ can apply via the National Voters\' Service Portal (voters.eci.gov.in). You need proof of age and address.',
        steps: ['Visit NVSP portal', 'Fill Form 6', 'Submit documents', 'Receive EPIC card'] },
      { id: 'schedule', emoji: '📅', title: 'Election Schedule', color: '#8B5CF6',
        desc: 'ECI announces the schedule under the Model Code of Conduct.',
        details: 'Once announced, political parties must follow the MCC — no new schemes, no use of government resources for campaigning.',
        steps: ['ECI announces dates', 'MCC comes into effect', 'Candidates file nominations', 'Scrutiny & withdrawal'] },
      { id: 'campaign', emoji: '📣', title: 'Campaigning', color: '#EC4899',
        desc: 'Parties hold rallies, release manifestos.',
        details: 'Campaigns must stop 48 hours before polling (the "silence period"). Spending limits are strictly enforced.',
        steps: ['Party rallies', 'Manifesto release', 'Media campaigns', '48-hour silence period'] },
      { id: 'vote', emoji: '🗳️', title: 'Multi-Phase Polling', color: '#10B981',
        desc: 'Voting on EVMs with VVPAT slips across multiple phases.',
        details: 'Elections take place in phases (up to 7) over several weeks. Voters press a button on the EVM and get a VVPAT slip for verification.',
        steps: ['Check voter slip', 'Queue at booth', 'Finger inked', 'Press EVM button, verify VVPAT'] },
      { id: 'count', emoji: '🏆', title: 'Counting Day', color: '#F59E0B',
        desc: 'All EVMs opened and counted simultaneously on one day.',
        details: 'Counting is done under strict supervision. The party/coalition with 272+ seats in Lok Sabha forms the government.',
        steps: ['Postal ballots counted first', 'EVM counting begins', 'Results declared', 'President invites coalition to form govt.'] },
    ],
    facts: [
      { title: 'FPTP System', desc: 'Candidate with the most votes in each constituency wins, even without a majority.', color: '#F97316' },
      { title: 'EVM + VVPAT', desc: 'Electronic Voting Machines with paper trail ensure accuracy and transparency.', color: '#22C55E' },
      { title: 'Reserved Seats', desc: '131 Lok Sabha seats are reserved for Scheduled Castes and Scheduled Tribes.', color: '#8B5CF6' },
      { title: 'Model Code of Conduct', desc: 'A set of rules binding all parties once elections are announced.', color: '#EC4899' },
    ],
    misconceptions: [
      { myth: '❌ "EVMs can be hacked easily"', fact: '✅ EVMs are standalone, not connected to any network.' },
      { myth: '❌ "Only the largest party can govern"', fact: '✅ Coalition governments are common in India\'s multi-party system.' },
    ]
  },
  UK: {
    name: 'United Kingdom', flag: '🇬🇧',
    stats: [
      { label: 'Eligible Voters', value: '47M+', icon: '👥' },
      { label: 'Parliament Seats', value: '650', icon: '🏛️' },
      { label: 'Seats for Majority', value: '326', icon: '🏆' },
      { label: 'Election Cycle', value: '5 Years', icon: '📅' },
    ],
    stages: [
      { id: 'reg', emoji: '📝', title: 'Electoral Registration', color: '#1D4ED8',
        desc: 'Add yourself to the electoral roll at your local council.',
        details: 'You can register at 16 but vote at 18. Registration is a legal requirement. Use gov.uk/register-to-vote.',
        steps: ['Check eligibility', 'Register at gov.uk', 'Receive poll card', 'Find your polling station'] },
      { id: 'dissolution', emoji: '🔔', title: 'Dissolution & Writ', color: '#7C3AED',
        desc: 'Parliament is dissolved and writs are issued for elections.',
        details: 'The Prime Minister advises the King to dissolve Parliament. The formal election period (around 25 working days) then begins.',
        steps: ['PM advises dissolution', 'Parliament prorogued', 'Writs issued to constituencies', 'Nomination period opens'] },
      { id: 'campaign', emoji: '📣', title: 'Short Campaign', color: '#EC4899',
        desc: 'Intense 5-6 week campaign with strict spending caps.',
        details: 'Broadcast media must remain neutral. Candidates must declare all spending. Party election broadcasts are allocated fairly.',
        steps: ['Candidates nominated', 'Manifestos launched', 'Leader debates on TV', 'Local canvassing'] },
      { id: 'vote', emoji: '🗳️', title: 'Polling Day (Thursday)', color: '#10B981',
        desc: 'Polls open 7am–10pm. Vote with a pencil on a paper ballot.',
        details: 'Photo ID is now required at polling stations in England (introduced 2023). Scotland, Wales, and Northern Ireland have different rules.',
        steps: ['Bring photo ID (England)', 'Visit polling station', 'Mark an X on paper ballot', 'Place in ballot box'] },
      { id: 'count', emoji: '🏆', title: 'Overnight Count', color: '#F59E0B',
        desc: 'Paper ballots are counted manually through the night.',
        details: 'Results are declared constituency-by-constituency. The first results usually come within 2-3 hours of polls closing. BBC, ITV, and Sky run exit polls.',
        steps: ['Polls close at 10pm', 'Exit poll released', 'Counting begins', 'Returning officers declare results'] },
    ],
    facts: [
      { title: 'First Past the Post', desc: 'The MP candidate with the most votes wins, even if they get less than 50%.', color: '#1D4ED8' },
      { title: 'The King\'s Role', desc: 'The monarch plays a ceremonial role — inviting the leader of the largest party to form a government.', color: '#DC2626' },
      { title: 'Hung Parliament', desc: 'If no party wins 326+ seats, a coalition or minority government must be negotiated.', color: '#7C3AED' },
      { title: 'Devolution', desc: 'Scotland, Wales, and Northern Ireland have their own devolved parliaments/assemblies.', color: '#10B981' },
    ],
    misconceptions: [
      { myth: '❌ "The Prime Minister is elected directly"', fact: '✅ The PM is the leader of the party that wins the most seats in Parliament.' },
      { myth: '❌ "The UK has one parliament"', fact: '✅ Scotland, Wales, and NI all have their own devolved legislatures.' },
    ]
  },
  Generic: {
    name: 'Democratic Basics', flag: '🌍',
    stats: [
      { label: 'Democracies Worldwide', value: '100+', icon: '🌍' },
      { label: 'Avg. Voting Age', value: '18', icon: '🎂' },
      { label: 'Voting Systems', value: '5+', icon: '⚙️' },
      { label: 'Core Principles', value: '3', icon: '📜' },
    ],
    stages: [
      { id: 'reg', emoji: '📝', title: 'Voter Registration', color: '#7C3AED',
        desc: 'Eligible citizens are added to the official voter list.',
        details: 'Ensures "one person, one vote". May be automatic (as in many countries) or require a citizen to actively register.',
        steps: ['Prove citizenship & age', 'Submit registration', 'Added to electoral roll', 'Receive voter card'] },
      { id: 'nomination', emoji: '🙋', title: 'Candidate Nomination', color: '#8B5CF6',
        desc: 'Eligible individuals file to run for office.',
        details: 'Candidates typically need to pay a deposit, gather signatures, or be endorsed by a recognized party.',
        steps: ['File nomination papers', 'Pay election deposit', 'Background verification', 'Official ballot listing'] },
      { id: 'campaign', emoji: '📣', title: 'Campaign Period', color: '#EC4899',
        desc: 'Candidates present their platforms to voters.',
        details: 'Campaigns are regulated to ensure fairness: spending limits, equal media access, and campaigning blackout periods.',
        steps: ['Policy debate', 'Community outreach', 'Media appearances', 'Final rally before silence period'] },
      { id: 'vote', emoji: '🗳️', title: 'Polling Day', color: '#10B981',
        desc: 'Citizens cast secret ballots.',
        details: 'The secret ballot protects voters from intimidation. Methods include paper ballots, electronic machines, and increasingly, verified online voting.',
        steps: ['Verify identity', 'Receive ballot', 'Mark choice in private', 'Submit ballot'] },
      { id: 'result', emoji: '📊', title: 'Results & Transfer', color: '#F59E0B',
        desc: 'Votes are tallied and power is peacefully transferred.',
        details: 'Results are announced publicly and verified by an independent body. Losers concede and winners prepare to take office.',
        steps: ['Votes tallied', 'Results certified', 'Losing candidates concede', 'Peaceful handover of power'] },
    ],
    facts: [
      { title: 'Secret Ballot', desc: 'Introduced in Australia in 1856, it protects voters from intimidation.', color: '#7C3AED' },
      { title: 'Women\'s Suffrage', desc: 'New Zealand was the first country to grant women the right to vote, in 1893.', color: '#EC4899' },
      { title: 'Compulsory Voting', desc: 'Countries like Australia and Brazil legally require citizens to vote.', color: '#F59E0B' },
      { title: 'PR vs. FPTP', desc: 'Proportional Representation gives smaller parties more seats than First Past The Post.', color: '#10B981' },
    ],
    misconceptions: [
      { myth: '❌ "Democracy is just majority rule"', fact: '✅ True democracy also protects minority rights through constitutional checks.' },
      { myth: '❌ "All democracies work the same way"', fact: '✅ There are presidential, parliamentary, and hybrid systems with major differences.' },
    ]
  }
};

export const QUIZ_QUESTIONS = [
  { term: 'Ballot',        definition: 'The tool used to cast a vote — paper or electronic' },
  { term: 'Constituency', definition: 'A geographic area electing one representative' },
  { term: 'Incumbent',    definition: 'The current holder of a political office' },
  { term: 'Manifesto',    definition: 'A party\'s public declaration of policies and plans' },
  { term: 'Quorum',       definition: 'The minimum number of members needed to conduct business' },
  { term: 'Suffrage',     definition: 'The legal right to vote in public elections' },
];

// =============================================
// AI KNOWLEDGE BASE - keyword → answer map
// =============================================
export const AI_KB = [
  { keys: ['hi','hello','hey','howdy'], answer: () => "Hello! 👋 Ask me anything about elections, voting rights, or how democracy works!" },
  { keys: ['age','how old','minimum age','18'], answer: (c) => ({
      US: "In the US, you must be **18 years old** on or before Election Day. Some states allow 17-year-olds to vote in primaries if they'll be 18 by the general election.",
      India: "In India, the minimum voting age is **18 years**. This was lowered from 21 by the 61st Constitutional Amendment in 1988.",
      UK: "In the UK, you must be **18** to vote in general elections. However, in Scotland and Wales, 16-year-olds can vote in devolved elections.",
      Generic: "Most democracies set the voting age at **18**, though some countries like Austria and Scotland allow 16-year-olds to vote in certain elections."
    }[c]) },
  { keys: ['register','registration','sign up','enroll','roll'], answer: (c) => ({
      US: "Register at **vote.gov**. Deadlines vary by state — some allow same-day registration, others require it 30 days in advance. You'll need proof of citizenship.",
      India: "Register at **voters.eci.gov.in** using Form 6. You need proof of age (e.g. birth certificate) and address. You'll receive an EPIC (Voter ID) card.",
      UK: "Register at **gov.uk/register-to-vote**. You'll need your National Insurance number. The deadline is typically 12 working days before an election.",
      Generic: "Voter registration processes vary, but typically you submit proof of citizenship, age, and address to your local election authority."
    }[c]) },
  { keys: ['when','date','day','schedule','held'], answer: (c) => ({
      US: "US federal elections are held on the **first Tuesday after the first Monday in November**. Presidential elections occur every 4 years; midterms every 2 years.",
      India: "Indian election dates are announced by the **Election Commission of India** and vary each cycle. They span multiple phases over several weeks.",
      UK: "UK general elections are held at most every **5 years**. They have traditionally been on **Thursdays**. Snap elections can be called earlier.",
      Generic: "Election dates vary widely. Most democracies specify a maximum term length (often 4–5 years) after which elections must be held."
    }[c]) },
  { keys: ['evm','machine','electronic','voting machine'], answer: () => "An **EVM (Electronic Voting Machine)** is a standalone device used to record votes electronically. India uses EVMs with a **VVPAT** (Voter Verifiable Paper Audit Trail) so voters can confirm their vote was recorded correctly. EVMs are not connected to the internet." },
  { keys: ['electoral college','electors','270'], answer: () => "The **Electoral College** is the US system for electing the President. Each state gets a number of electors equal to its Congressional seats (House + Senate). A candidate needs **270 out of 538** electoral votes to win. Most states are winner-take-all." },
  { keys: ['fptp','first past','system','voting system'], answer: () => "**First Past The Post (FPTP)** is the most common electoral system. The candidate with the **most votes wins**, even without a majority. It's used in the US, UK, India, and Canada. Critics say it can produce parliaments not reflecting the popular vote." },
  { keys: ['mail','postal','absentee','early'], answer: (c) => ({
      US: "In the US, most states offer **mail-in/absentee voting**. Request a ballot from your county clerk. Many states also have **early in-person voting** weeks before Election Day.",
      India: "In India, **postal ballots** are available for service voters (military, overseas officials) and senior citizens/people with disabilities in some states.",
      UK: "UK voters can apply for a **postal vote** up to 6 working days before polling day. You can also apply for a **proxy vote** if you can't get to the polling station.",
      Generic: "Many democracies now offer early voting, absentee ballots, and postal voting to increase accessibility and participation."
    }[c]) },
  { keys: ['id','identification','document','proof'], answer: (c) => ({
      US: "ID requirements vary by state — some require photo ID, others accept a signature. Check your **state's Secretary of State website** for exact rules.",
      India: "Bring your **EPIC (Voter ID) card**. If you don't have one, 12 alternative documents are accepted, including Aadhaar, passport, and driving licence.",
      UK: "Since 2023, **photo ID is required** to vote in England (e.g. passport, driving licence). Scotland, Wales, and NI have different rules.",
      Generic: "Most countries require some form of identity verification. This may be a national ID, voter card, or other official document."
    }[c]) },
  { keys: ['swing','battleground','key state'], answer: () => "A **swing state** (or battleground state) is one where both major parties have a realistic chance of winning. In US elections, states like **Pennsylvania, Michigan, Wisconsin, and Arizona** often determine the outcome because they are closely contested." },
  { keys: ['mcc','model code','code of conduct'], answer: () => "The **Model Code of Conduct (MCC)** is a set of guidelines issued by the Election Commission of India that applies to all political parties once elections are announced. It bans new government schemes, use of state resources for campaigning, and hate speech during the election period." },
  { keys: ['coalition','hung','minority'], answer: () => "A **coalition government** forms when no single party wins an outright majority. Multiple parties agree to govern together. A **hung parliament** (UK) or a fractured mandate (India) forces parties to negotiate and form alliances to reach a majority." },
  { keys: ['vvpat','paper trail','verify'], answer: () => "**VVPAT (Voter Verifiable Paper Audit Trail)** is a printer attached to the EVM in India. After pressing the button, a slip showing the candidate's name and symbol is displayed for 7 seconds, then stored in a sealed box. It provides a physical record to verify electronic results." },
  { keys: ['secret ballot','anonymous','private'], answer: () => "The **secret ballot** (also called the Australian ballot) means your vote is completely private — no one can see who you voted for. It was introduced to prevent vote-buying and voter intimidation. Today it is a cornerstone of free and fair elections." },
  { keys: ['manifesto','platform','policy'], answer: () => "A **manifesto** is a formal document published by a political party before an election, outlining their promises, policies, and vision for governance. It helps voters compare parties and holds the winning party accountable after the election." },
  { keys: ['suffrage','right to vote','women','universal'], answer: () => "**Universal suffrage** means all adult citizens have the right to vote regardless of gender, race, religion, or wealth. New Zealand was the first country to grant women the vote in **1893**. Most countries achieved universal suffrage during the 20th century." },
];
