import React, { useState, useEffect } from 'react';

// ==========================================
// 1. DATA & THEMES
// ==========================================
const THEMES = {
  US: { primary: 'bg-blue-600', hover: 'hover:bg-blue-700', text: 'text-blue-600', gradient: 'from-blue-600 to-red-500' },
  India: { primary: 'bg-orange-500', hover: 'hover:bg-orange-600', text: 'text-orange-600', gradient: 'from-orange-500 via-white to-green-500' },
  UK: { primary: 'bg-red-600', hover: 'hover:bg-red-700', text: 'text-red-600', gradient: 'from-blue-800 to-red-600' },
  Generic: { primary: 'bg-indigo-600', hover: 'hover:bg-indigo-700', text: 'text-indigo-600', gradient: 'from-indigo-500 to-purple-600' }
};

const ELECTION_DATA = {
  US: {
    name: "United States",
    facts: [
      { title: "Electoral College", desc: "A total of 538 electoral votes are available. 270 are needed to win the presidency." },
      { title: "Voter Turnout", desc: "Historically ranges between 50% and 65% for presidential elections." },
      { title: "Voting Methods", desc: "Includes in-person voting, early voting, and mail-in absentee ballots depending on the state." }
    ],
    stages: [
      { id: 'reg', title: 'Voter Registration', color: 'blue', desc: 'Registering to vote in your state.', details: 'You must be 18 and a US citizen. Some states allow same-day registration.' },
      { id: 'camp', title: 'Primaries & Caucuses', color: 'purple', desc: 'Parties choose their nominees.', details: 'Candidates outline their platforms and debate key issues.' },
      { id: 'vote', title: 'General Election', color: 'green', desc: 'Casting your ballot.', details: 'Held on the Tuesday after the first Monday in November.' },
      { id: 'count', title: 'Electoral College', color: 'gold', desc: 'Electors cast official votes.', details: 'The candidate with 270+ electoral votes wins.' }
    ]
  },
  India: {
    name: "India",
    facts: [
      { title: "Largest Democracy", desc: "India has over 900 million eligible voters, making it the largest democratic exercise in the world." },
      { title: "EVMs", desc: "Uses Electronic Voting Machines with a VVPAT (Voter Verifiable Paper Audit Trail) system." },
      { title: "Multi-phase", desc: "General elections take place in multiple phases spanning over a month for security and logistics." }
    ],
    stages: [
      { id: 'reg', title: 'Voter Registration', color: 'orange', desc: 'Getting your EPIC card.', details: 'Must be 18. Registration is done through the Election Commission of India.' },
      { id: 'camp', title: 'Campaigning', color: 'blue', desc: 'Rallies and manifestos.', details: 'Regulated under the strict Model Code of Conduct.' },
      { id: 'vote', title: 'Polling Phases', color: 'green', desc: 'Using EVMs.', details: 'Voting happens in up to 7 phases across the country.' },
      { id: 'count', title: 'Counting Day', color: 'gold', desc: 'Simultaneous counting.', details: 'First-past-the-post system determines the winner for the Lok Sabha.' }
    ]
  },
  UK: {
    name: "United Kingdom",
    facts: [
      { title: "Parliamentary System", desc: "Voters elect Members of Parliament (MPs). The party with the most MPs forms the government." },
      { title: "Prime Minister", desc: "The leader of the winning party becomes the Prime Minister." },
      { title: "Snap Elections", desc: "Elections must be held every 5 years, but can be called earlier." }
    ],
    stages: [
      { id: 'reg', title: 'Electoral Register', color: 'red', desc: 'Registering on the roll.', details: 'Must be 18 to vote. Registration is legally required.' },
      { id: 'camp', title: 'Short Campaign', color: 'purple', desc: 'Intense 5-6 week campaign.', details: 'Strict spending limits and broadcast neutrality rules apply.' },
      { id: 'vote', title: 'Polling Day', color: 'green', desc: 'Thursday voting.', details: 'Polls open from 7am to 10pm at local stations.' },
      { id: 'count', title: 'Declaration', color: 'gold', desc: 'Overnight counting.', details: 'First-past-the-post system to elect MPs.' }
    ]
  },
  Generic: {
    name: "Generic Process",
    facts: [
      { title: "Secret Ballot", desc: "Votes are cast in secret to prevent intimidation and bribery." },
      { title: "Universal Suffrage", desc: "All adult citizens have the right to vote regardless of wealth, gender, or race." },
      { title: "Independent Commission", desc: "Elections are run by an impartial body to ensure fairness." }
    ],
    stages: [
      { id: 'reg', title: 'Registration', color: 'blue', desc: 'Adding eligible citizens.', details: 'Ensures "one person, one vote".' },
      { id: 'camp', title: 'Campaign', color: 'purple', desc: 'Presenting platforms.', details: 'Voters learn about issues and attend debates.' },
      { id: 'vote', title: 'Election Day', color: 'green', desc: 'Casting ballots.', details: 'Done at polling stations, via mail, or online.' },
      { id: 'count', title: 'Results', color: 'gold', desc: 'Tally and announcement.', details: 'Followed by a peaceful transfer of power.' }
    ]
  }
};

const QUIZ_QUESTIONS = [
  { term: 'Ballot', definition: 'The physical or digital tool used to cast a vote' },
  { term: 'Constituency', definition: 'A specific geographical area that an elected official represents' },
  { term: 'Incumbent', definition: 'The person who currently holds the political office' },
  { term: 'Manifesto', definition: 'A public declaration of policies and aims issued by a party' }
];

// ==========================================
// 2. MAIN COMPONENT
// ==========================================
export default function ElectionAssistant() {
  const [country, setCountry] = useState('US');
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('timeline'); // timeline, facts, quiz
  const [progress, setProgress] = useState(0);
  
  // Chatbot State
  const [chatQuery, setChatQuery] = useState('');
  const [chatHistory, setChatHistory] = useState([{ role: 'assistant', content: 'Hello! I am your AI Assistant. Ask me anything about elections!' }]);
  const [isChatLoading, setIsChatLoading] = useState(false);

  // Quiz / Timeline State
  const [quizScore, setQuizScore] = useState(null);
  const [activeStage, setActiveStage] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [matchedPairs, setMatchedPairs] = useState([]);

  const theme = THEMES[country];

  // ==========================================
  // 3. SMARTER AI SIMULATOR
  // ==========================================
  const generateAIResponse = (query, currentCountry) => {
    const q = query.toLowerCase();
    
    // Greeting
    if (q.includes('hi') || q.includes('hello') || q.includes('hey')) {
      return "Hello there! What would you like to know about the democratic process or voting?";
    }
    
    // Age/Registration
    if (q.includes('age') || q.includes('old') || q.includes('register')) {
      if (currentCountry === 'US') return "In the United States, you must be a U.S. citizen and at least 18 years old on or before Election Day to vote. Registration deadlines vary by state!";
      if (currentCountry === 'India') return "In India, any citizen who is 18 years or older can apply for a Voter ID (EPIC) to vote. Registration is handled by the Election Commission of India.";
      if (currentCountry === 'UK') return "In the UK, you can register to vote at 16, but you cannot actually vote in elections until you are 18.";
      return "In most democracies, the voting age is 18 years old, and you must register before election day.";
    }
    
    // When/Dates
    if (q.includes('when') || q.includes('date') || q.includes('day')) {
      if (currentCountry === 'US') return "In the US, federal elections are held on the Tuesday immediately following the first Monday in November.";
      if (currentCountry === 'UK') return "In the UK, general elections have traditionally been held on Thursdays.";
      if (currentCountry === 'India') return "In India, election dates are announced by the Election Commission and take place over several weeks in multiple phases.";
      return "Election dates vary by country, but they are usually scheduled on specific standard days or announced months in advance.";
    }

    // specific terms
    if (q.includes('evm') || q.includes('machine')) {
      return "EVM stands for Electronic Voting Machine. They are widely used in countries like India to electronically record votes, often accompanied by a paper trail (VVPAT) for verification.";
    }
    
    if (q.includes('electoral college')) {
      return "The Electoral College is the process used in the US to elect the President. Each state gets electors based on population. A candidate needs 270 out of 538 electoral votes to win.";
    }

    // Default Fallback
    return `That's a great question about elections! In ${ELECTION_DATA[currentCountry].name}, the democratic process relies on citizen participation. (To get deeper answers, please integrate a real Claude API backend!)`;
  };

  const askClaude = async (e) => {
    e.preventDefault();
    if (!chatQuery.trim()) return;
    
    const userMessage = chatQuery.trim();
    const newHistory = [...chatHistory, { role: 'user', content: userMessage }];
    setChatHistory(newHistory);
    setChatQuery('');
    setIsChatLoading(true);

    setTimeout(() => {
      const aiResponse = generateAIResponse(userMessage, country);
      setChatHistory([...newHistory, { role: 'assistant', content: aiResponse }]);
      setIsChatLoading(false);
    }, 1000);
  };

  // ==========================================
  // 4. EVENT HANDLERS
  // ==========================================
  const handleDrop = (e, definition) => {
    e.preventDefault();
    const term = e.dataTransfer.getData('text/plain');
    const isCorrect = QUIZ_QUESTIONS.find(q => q.term === term && q.definition === definition);
    
    if (isCorrect && !matchedPairs.includes(term)) {
      const newMatches = [...matchedPairs, term];
      setMatchedPairs(newMatches);
      setProgress(Math.min(100, progress + 15));

      if (newMatches.length === QUIZ_QUESTIONS.length) {
        setQuizScore(100);
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 5000);
      }
    }
  };

  // ==========================================
  // RENDER
  // ==========================================
  const stages = ELECTION_DATA[country].stages;
  const facts = ELECTION_DATA[country].facts;

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${darkMode ? 'bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      
      {/* HEADER */}
      <header className={`sticky top-0 z-50 p-4 shadow-md transition-colors ${darkMode ? 'bg-slate-800' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${theme.gradient} flex items-center justify-center text-white font-bold text-xl`}>🗳️</div>
            <div>
              <h1 className={`text-2xl font-extrabold tracking-tight ${theme.text}`}>Democracy Guide</h1>
              <p className="text-xs opacity-70 font-medium">Interactive Election Assistant</p>
            </div>
          </div>
          
          <div className="flex gap-4 items-center w-full md:w-auto">
            <select 
              value={country} 
              onChange={(e) => { 
                setCountry(e.target.value); 
                setProgress(0); 
                setActiveStage(null);
                setMatchedPairs([]);
                setQuizScore(null);
                setChatHistory([{ role: 'assistant', content: `Hello! I am ready to answer your questions about the ${ELECTION_DATA[e.target.value].name} election process.`}]);
              }}
              className={`px-4 py-2 w-full md:w-48 rounded-lg border font-semibold outline-none cursor-pointer ${darkMode ? 'bg-slate-700 border-slate-600' : 'bg-slate-100 border-slate-300'}`}
            >
              {Object.keys(ELECTION_DATA).map(c => <option key={c} value={c}>{ELECTION_DATA[c].name}</option>)}
            </select>
            
            <button onClick={() => setDarkMode(!darkMode)} className={`p-2 rounded-full ${darkMode ? 'bg-slate-700 text-yellow-300' : 'bg-slate-200 text-slate-700'}`}>
              {darkMode ? '🌙' : '☀️'}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 mt-4">
        
        {/* LEFT COLUMN: Main Interactive Area */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* TABS NAVIGATION */}
          <div className={`flex rounded-xl shadow overflow-hidden ${darkMode ? 'bg-slate-800' : 'bg-white'}`}>
            <button 
              onClick={() => setActiveTab('timeline')}
              className={`flex-1 py-4 font-bold text-sm transition-colors border-b-4 ${activeTab === 'timeline' ? `border-current ${theme.text} bg-slate-50 dark:bg-slate-700` : 'border-transparent opacity-60 hover:opacity-100'}`}
            >
              Process Timeline
            </button>
            <button 
              onClick={() => setActiveTab('facts')}
              className={`flex-1 py-4 font-bold text-sm transition-colors border-b-4 ${activeTab === 'facts' ? `border-current ${theme.text} bg-slate-50 dark:bg-slate-700` : 'border-transparent opacity-60 hover:opacity-100'}`}
            >
              Election Facts
            </button>
            <button 
              onClick={() => setActiveTab('quiz')}
              className={`flex-1 py-4 font-bold text-sm transition-colors border-b-4 ${activeTab === 'quiz' ? `border-current ${theme.text} bg-slate-50 dark:bg-slate-700` : 'border-transparent opacity-60 hover:opacity-100'}`}
            >
              Knowledge Quiz
            </button>
          </div>

          {/* TAB CONTENT: TIMELINE */}
          {activeTab === 'timeline' && (
            <div className={`p-6 rounded-xl shadow-lg animate-fadeIn ${darkMode ? 'bg-slate-800' : 'bg-white'}`}>
              <h2 className="text-2xl font-bold mb-8 pb-4 border-b dark:border-slate-700 flex items-center gap-3">
                <span className={`w-4 h-4 rounded-full ${theme.primary}`}></span>
                The Process in {ELECTION_DATA[country].name}
              </h2>
              
              <div className="space-y-4">
                {stages.map((stage, idx) => {
                  const isActive = activeStage === stage.id;
                  return (
                    <div key={stage.id} className="relative pl-12 py-2">
                      {idx !== stages.length - 1 && <div className="absolute left-[21px] top-10 bottom-[-24px] w-0.5 bg-slate-200 dark:bg-slate-700"></div>}
                      
                      <div 
                        className={`absolute left-[5px] top-4 w-8 h-8 rounded-full border-4 z-10 cursor-pointer transition-all hover:scale-110 flex items-center justify-center font-bold text-xs
                          ${isActive ? `${theme.primary} border-white text-white` : 'bg-white border-slate-300 dark:bg-slate-800 dark:text-slate-400'}`}
                        onClick={() => {
                          setActiveStage(isActive ? null : stage.id);
                          setProgress(Math.max(progress, Math.floor(((idx + 1) / stages.length) * 40)));
                        }}
                      >{idx + 1}</div>
                      
                      <div 
                        className={`p-4 rounded-xl cursor-pointer border transition-colors ${isActive ? `bg-opacity-10 border-opacity-50 ${theme.primary.replace('bg-', 'bg-').replace('600', '100')} ${theme.text.replace('text-', 'border-')}` : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-750'}`}
                        onClick={() => setActiveStage(isActive ? null : stage.id)}
                      >
                        <h3 className={`text-xl font-bold ${isActive ? theme.text : ''}`}>{stage.title}</h3>
                        <p className="opacity-80 mt-1">{stage.desc}</p>
                      </div>

                      {isActive && (
                        <div className={`p-5 ml-4 mt-2 rounded-xl shadow-inner animate-fadeIn ${darkMode ? 'bg-slate-900 border border-slate-700' : 'bg-slate-50 border border-slate-200'}`}>
                          <p className="font-medium leading-relaxed">{stage.details}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB CONTENT: FACTS */}
          {activeTab === 'facts' && (
            <div className={`p-6 rounded-xl shadow-lg animate-fadeIn ${darkMode ? 'bg-slate-800' : 'bg-white'}`}>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                📚 Key Facts: {ELECTION_DATA[country].name}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {facts.map((fact, idx) => (
                  <div key={idx} className={`p-5 rounded-lg border-l-4 shadow-sm ${darkMode ? 'bg-slate-700 border-slate-500' : 'bg-slate-50 border-slate-300'}`} style={{ borderLeftColor: idx === 0 ? '#ef4444' : idx === 1 ? '#3b82f6' : '#10b981' }}>
                    <h3 className="font-bold text-lg mb-2">{fact.title}</h3>
                    <p className="opacity-80 text-sm">{fact.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB CONTENT: QUIZ */}
          {activeTab === 'quiz' && (
            <div className={`p-6 rounded-xl shadow-lg relative overflow-hidden animate-fadeIn ${darkMode ? 'bg-slate-800' : 'bg-white'}`}>
              {showConfetti && <div className="absolute inset-0 z-50 flex justify-center items-center"><div className="animate-bounce text-8xl">🎉🎊</div></div>}
              
              <h2 className="text-2xl font-bold mb-2">Knowledge Match</h2>
              <p className="opacity-70 text-sm mb-6">Drag the terms on the left to their correct definitions.</p>

              {quizScore ? (
                <div className="text-center p-8 bg-green-50 dark:bg-green-900/20 rounded-xl border border-green-200 dark:border-green-800">
                  <div className="text-5xl mb-4">🎖️</div>
                  <h3 className="text-2xl font-extrabold text-green-600 dark:text-green-400 mb-2">100% Correct!</h3>
                  <button onClick={() => { setQuizScore(null); setMatchedPairs([]); }} className={`mt-4 px-6 py-2 ${theme.primary} text-white font-bold rounded-lg ${theme.hover} transition`}>Retake Quiz</button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <h3 className="font-bold text-slate-500 text-xs tracking-wider mb-4">Terms</h3>
                    {QUIZ_QUESTIONS.map((q, i) => {
                      const isMatched = matchedPairs.includes(q.term);
                      return (
                        <div key={`term-${i}`} draggable={!isMatched} onDragStart={(e) => { e.dataTransfer.setData('text/plain', q.term); }} className={`p-3 rounded-lg border-2 text-center font-bold transition-all ${isMatched ? 'bg-slate-100 border-slate-200 text-slate-400 dark:bg-slate-800 opacity-50' : 'bg-white border-blue-400 text-blue-700 cursor-grab active:cursor-grabbing dark:bg-slate-700'}`}>
                          {q.term}
                        </div>
                      )
                    })}
                  </div>
                  <div className="space-y-3">
                    <h3 className="font-bold text-slate-500 text-xs tracking-wider mb-4">Definitions</h3>
                    {QUIZ_QUESTIONS.map((q, i) => {
                      const isMatched = matchedPairs.includes(q.term);
                      return (
                        <div key={`def-${i}`} onDragOver={(e)=>e.preventDefault()} onDrop={(e) => handleDrop(e, q.definition)} className={`p-3 rounded-lg border-2 min-h-[60px] flex items-center transition-all ${isMatched ? 'bg-green-100 border-green-400 text-green-800' : 'bg-slate-50 border-dashed border-slate-300 dark:bg-slate-800/50'}`}>
                          {isMatched ? <span className="font-bold w-full text-center">{q.term} ✅</span> : <span className="text-sm opacity-80">{q.definition}</span>}
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Chatbot & Progress */}
        <div className="space-y-6">
          
          {/* PROGRESS */}
          <div className={`p-5 rounded-xl shadow-lg ${darkMode ? 'bg-slate-800' : 'bg-white'}`}>
            <div className="flex justify-between items-end mb-3">
              <h3 className="font-bold">Total Progress</h3>
              <span className={`text-xl font-extrabold ${theme.text}`}>{progress}%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-3 dark:bg-slate-700 overflow-hidden">
              <div className={`h-3 rounded-full transition-all duration-1000 ${theme.primary}`} style={{ width: `${progress}%` }}></div>
            </div>
          </div>

          {/* SMARTER AI BOT */}
          <div className={`p-5 rounded-xl shadow-lg flex flex-col h-[500px] ${darkMode ? 'bg-slate-800' : 'bg-white'}`}>
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2 border-b pb-3 dark:border-slate-700">
              🤖 Smart Guide Bot
            </h2>
            
            <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2">
              {chatHistory.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${msg.role === 'user' ? `${theme.primary} text-white rounded-br-none` : 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-100 rounded-bl-none shadow-sm'}`}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {isChatLoading && (
                <div className="flex justify-start"><div className="bg-slate-100 p-3 rounded-2xl rounded-bl-none shadow-sm dark:bg-slate-700 text-slate-400">Typing...</div></div>
              )}
            </div>

            <form onSubmit={askClaude} className="flex gap-2">
              <input 
                type="text" 
                value={chatQuery}
                onChange={(e) => setChatQuery(e.target.value)}
                placeholder="Ask about age, dates, EVMs..."
                className={`flex-1 px-3 py-2 text-sm rounded-lg border outline-none ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-slate-50 border-slate-300'}`}
              />
              <button disabled={!chatQuery.trim() || isChatLoading} className={`px-4 py-2 ${theme.primary} text-white font-bold rounded-lg ${theme.hover} disabled:opacity-50`}>
                Ask
              </button>
            </form>
          </div>

        </div>
      </main>
    </div>
  );
}
