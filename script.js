// ── Word Database ──
const WORDS = {
  animals: [
    { word: 'elephant', hint: 'Large gray mammal with a trunk', definition: 'A large herbivorous mammal with a long trunk, known for its intelligence' },
    { word: 'giraffe', hint: 'Tallest land animal', definition: 'A tall African animal with a very long neck and spotted coat' },
    { word: 'dolphin', hint: 'Intelligent marine mammal', definition: 'A highly intelligent marine mammal known for its playful behavior' },
    { word: 'penguin', hint: 'Black and white flightless bird', definition: 'A flightless bird native to cold regions, excellent swimmer' },
    { word: 'butterfly', hint: 'Colorful flying insect', definition: 'An insect with large colorful wings that undergoes metamorphosis' },
    { word: 'crocodile', hint: 'Large reptile near water', definition: 'A large semiaquatic reptile with powerful jaws' },
    { word: 'cheetah', hint: 'Fastest land animal', definition: 'The fastest land animal, capable of speeds up to 75 mph' },
    { word: 'octopus', hint: 'Eight-armed sea creature', definition: 'A soft-bodied cephalopod with eight arms and remarkable intelligence' },
    { word: 'flamingo', hint: 'Pink wading bird', definition: 'A tall wading bird with distinctive pink plumage' },
    { word: 'jaguar', hint: 'Spotted big cat of Americas', definition: 'A large wild cat native to the Americas with spotted fur' },
  ],
  food: [
    { word: 'spaghetti', hint: 'Italian pasta in long thin strands', definition: 'Long, thin pasta originating from Italy' },
    { word: 'chocolate', hint: 'Sweet brown treat from cocoa', definition: 'A sweet confection made from roasted cacao beans' },
    { word: 'pizza', hint: 'Italian dish with cheese and toppings', definition: 'A baked flatbread topped with tomato sauce, cheese, and various toppings' },
    { word: 'sandwich', hint: 'Two slices of bread with filling', definition: 'Food made by placing filling between two slices of bread' },
    { word: 'avocado', hint: 'Green creamy fruit', definition: 'A green-skinned fruit with creamy flesh, rich in healthy fats' },
    { word: 'broccoli', hint: 'Green tree-like vegetable', definition: 'A green vegetable resembling a miniature tree, high in nutrients' },
    { word: 'croissant', hint: 'Flaky French pastry', definition: 'A buttery, flaky French pastry shaped in a crescent' },
    { word: 'lasagna', hint: 'Layered Italian baked pasta', definition: 'A baked Italian dish with layers of pasta, meat, and cheese' },
    { word: 'mango', hint: 'Tropical stone fruit', definition: 'A juicy tropical fruit with a sweet orange flesh' },
    { word: 'pretzel', hint: 'Twisted baked snack', definition: 'A baked snack twisted into a knot shape, often salted' },
  ],
  technology: [
    { word: 'computer', hint: 'Electronic device for processing data', definition: 'A machine for performing calculations and processing data electronically' },
    { word: 'smartphone', hint: 'Mobile computing device', definition: 'A handheld electronic device combining phone and computing capabilities' },
    { word: 'keyboard', hint: 'Input device with keys', definition: 'A device with rows of keys used to input data into a computer' },
    { word: 'internet', hint: 'Global system of networks', definition: 'The global system of interconnected computer networks' },
    { word: 'algorithm', hint: 'Step-by-step problem-solving procedure', definition: 'A precise set of instructions for solving a problem or completing a task' },
    { word: 'database', hint: 'Organized collection of data', definition: 'A structured set of data held in a computer system' },
    { word: 'processor', hint: 'CPU – brain of a computer', definition: 'The central processing unit that executes instructions in a computer' },
    { word: 'software', hint: 'Programs running on a computer', definition: 'A set of programs and instructions that run on a computer' },
    { word: 'bluetooth', hint: 'Short-range wireless technology', definition: 'A wireless technology standard for short-range data exchange' },
    { word: 'satellite', hint: 'Orbiting space object', definition: 'An artificial body placed in orbit around the Earth for communication or data' },
  ],
  sports: [
    { word: 'football', hint: 'Popular team sport with a ball', definition: 'A sport played between two teams using a ball to score goals' },
    { word: 'basketball', hint: 'Sport with a hoop and ball', definition: 'A team sport where players shoot a ball through a raised hoop' },
    { word: 'tennis', hint: 'Racket sport on a court', definition: 'A sport played with a racket and ball over a net on a court' },
    { word: 'volleyball', hint: 'Sport with a net and rally', definition: 'A team sport where players hit a ball over a high net' },
    { word: 'cricket', hint: 'Bat and ball sport with wickets', definition: 'A bat-and-ball sport played between two teams of eleven' },
    { word: 'marathon', hint: 'Long-distance running race', definition: 'A long-distance running race covering 26.2 miles' },
    { word: 'gymnastics', hint: 'Acrobatic sport of flexibility', definition: 'A sport involving exercises requiring balance, strength, and flexibility' },
    { word: 'swimming', hint: 'Water sport and exercise', definition: 'The sport or activity of propelling oneself through water' },
    { word: 'archery', hint: 'Bow and arrow sport', definition: 'The sport of shooting arrows at a target using a bow' },
    { word: 'fencing', hint: 'Sword-fighting sport', definition: 'A competitive combat sport using swords (foil, épée, or sabre)' },
  ],
  science: [
    { word: 'gravity', hint: 'Force that pulls objects down', definition: 'The natural force of attraction between masses, especially Earth pulling objects down' },
    { word: 'photosynthesis', hint: 'Plants making food from sunlight', definition: 'The process by which plants use sunlight, water and CO₂ to produce food' },
    { word: 'molecule', hint: 'Smallest unit of a substance', definition: 'The smallest physical unit of an element or compound with all its chemical properties' },
    { word: 'evolution', hint: 'Species change over generations', definition: 'The gradual development of species over time through natural selection' },
    { word: 'thermometer', hint: 'Device measuring temperature', definition: 'An instrument for measuring temperature, using mercury or digital sensors' },
    { word: 'ecosystem', hint: 'Community of organisms and environment', definition: 'A biological community of interacting organisms and their environment' },
    { word: 'chromosome', hint: 'DNA-carrying structure in cells', definition: 'A thread-like structure of DNA and protein in cells carrying genetic information' },
    { word: 'electron', hint: 'Negative particle in an atom', definition: 'A subatomic particle with a negative charge orbiting the nucleus' },
    { word: 'nucleus', hint: 'Center of an atom or cell', definition: 'The central part of an atom or cell containing DNA' },
    { word: 'catalyst', hint: 'Speeds up chemical reactions', definition: 'A substance that accelerates a chemical reaction without being consumed' },
  ],
  nature: [
    { word: 'mountain', hint: 'Large elevated landform', definition: 'A large natural elevation of the earth\'s surface' },
    { word: 'waterfall', hint: 'Cascading water from a height', definition: 'A cascade of water falling from a height over a cliff or rock' },
    { word: 'forest', hint: 'Large area covered with trees', definition: 'A dense area of trees covering a large expanse of land' },
    { word: 'glacier', hint: 'Slow-moving river of ice', definition: 'A large body of ice moving slowly down a slope or valley' },
    { word: 'volcano', hint: 'Mountain that erupts lava', definition: 'A mountain with a vent through which lava and gases erupt' },
    { word: 'tornado', hint: 'Violent rotating column of air', definition: 'A mobile, destructive vortex of violently rotating winds' },
    { word: 'canyon', hint: 'Deep gorge carved by a river', definition: 'A deep narrow valley with steep sides, often carved by a river' },
    { word: 'rainforest', hint: 'Dense tropical jungle with heavy rain', definition: 'A dense forest in a tropical area with heavy annual rainfall' },
    { word: 'earthquake', hint: 'Shaking of the earth\'s surface', definition: 'A sudden shaking of the earth caused by movement of tectonic plates' },
    { word: 'peninsula', hint: 'Land surrounded by water on 3 sides', definition: 'A piece of land almost entirely surrounded by water' },
  ],
  movies: [
    { word: 'cinema', hint: 'Place where films are shown', definition: 'A theater where movies are projected and shown to audiences' },
    { word: 'director', hint: 'Person leading film production', definition: 'The creative head who oversees the making of a film' },
    { word: 'screenplay', hint: 'Script written for a film', definition: 'The written text of a film, including dialogue and scene descriptions' },
    { word: 'animation', hint: 'Moving images created frame by frame', definition: 'The technique of creating the illusion of motion through sequential images' },
    { word: 'documentary', hint: 'Non-fiction film about real events', definition: 'A film presenting factual information about real events or people' },
    { word: 'premiere', hint: 'First public showing of a film', definition: 'The first public performance or showing of a film or play' },
    { word: 'producer', hint: 'Person who finances a film', definition: 'The person responsible for overseeing and financing a film production' },
    { word: 'thriller', hint: 'Suspenseful film genre', definition: 'A film genre designed to create excitement and nervous anticipation' },
    { word: 'sequel', hint: 'Follow-up to an original film', definition: 'A film that continues the story of a previous film' },
    { word: 'subtitles', hint: 'Text displayed on screen during a film', definition: 'Translated captions displayed at the bottom of a film screen' },
  ],
  history: [
    { word: 'ancient', hint: 'Belonging to the very distant past', definition: 'Relating to a period of history before the Middle Ages' },
    { word: 'medieval', hint: 'From the Middle Ages', definition: 'Relating to the Middle Ages, roughly 5th to 15th centuries' },
    { word: 'revolution', hint: 'Sudden major political change', definition: 'A forcible overthrow of a government or social order' },
    { word: 'emperor', hint: 'Ruler of an empire', definition: 'A sovereign ruler of great power and rank over an empire' },
    { word: 'civilization', hint: 'Advanced organized society', definition: 'An advanced state of human society with culture, science, and government' },
    { word: 'pharaoh', hint: 'Ancient Egyptian ruler', definition: 'A ruler of ancient Egypt' },
    { word: 'democracy', hint: 'System where people vote for leaders', definition: 'A system of government where power is held by elected representatives' },
    { word: 'monument', hint: 'Structure built to commemorate', definition: 'A structure built to commemorate a person or event of importance' },
    { word: 'conquest', hint: 'Taking control by force', definition: 'The act of taking over a place or people by military force' },
    { word: 'dynasty', hint: 'Series of rulers from same family', definition: 'A line of hereditary rulers from the same family' },
  ]
};

// ── All Possible Achievements (Master List) ──
const ALL_ACHIEVEMENTS = [
  { id: 'first_word', name: 'First Steps', desc: 'Solve your first word', icon: 'fa-star' },
  { id: 'word_wizard', name: 'Word Wizard', desc: 'Got 5 correct answers', icon: 'fa-wand-magic-sparkles' },
  { id: 'perfect_ten', name: 'Perfect Ten', desc: 'Answered 10 words correctly', icon: 'fa-star' },
  { id: 'combo_king', name: 'Combo King', desc: 'Built a 3+ streak', icon: 'fa-layer-group' },
  { id: 'on_fire', name: 'On Fire', desc: 'Achieved a 5-word streak', icon: 'fa-fire' },
  { id: 'point_collector', name: 'Point Collector', desc: 'Scored 500+ points', icon: 'fa-coins' },
  { id: 'high_roller', name: 'High Roller', desc: 'Scored 1000+ points', icon: 'fa-gem' },
  { id: 'level_up', name: 'Level Up', desc: 'Reached level 2', icon: 'fa-bolt' },
  { id: 'rising_star', name: 'Rising Star', desc: 'Reached level 3', icon: 'fa-rocket' },
  { id: 'speed_demon', name: 'Speed Demon', desc: 'Answer with 15+ seconds left', icon: 'fa-gauge-high' },
  { id: 'no_hints', name: 'No Hints Needed', desc: 'Complete a game without hints', icon: 'fa-brain' },
  { id: 'perfectionist', name: 'Perfectionist', desc: 'Complete all 10 words with no skips', icon: 'fa-crown' },
];

// ── Game State ──
let gameState = {
  selectedCategory: null,
  selectedDifficulty: null,
  currentWord: null,
  currentWordIndex: 0,
  wordsQueue: [],
  score: 0,
  streak: 0,
  bestStreak: 0,
  level: 1,
  xp: 0,
  totalXP: 0,
  timeLeft: 45,
  totalTime: 45,
  combo: 1,
  correctAnswers: 0,
  gameActive: false,
  revealedLetters: [],
  hintUsed: false,
  soundEnabled: true,
  themeMode: 'light',
  isPaused: false,
  wordsSolved: 0,
  totalWordGoal: 10,
  scrambledWord: '',
  // For tracking per-game achievements
  hintsUsedThisGame: false,
  skippedThisGame: false,
  answeredFast: false,
};

const DIFFICULTY_TIMES = { easy: 45, medium: 30, hard: 20, expert: 15 };
const XP_LEVELS = [100, 250, 450, 700, 1000];

// ── DOM ──
const landingScreen = document.getElementById('landing-screen');
const gameplayScreen = document.getElementById('gameplay-screen');
const resultsScreen = document.getElementById('results-screen');
const categoryBtns = document.querySelectorAll('.category-btn');
const difficultyBtns = document.querySelectorAll('.difficulty-btn');
const startBtn = document.getElementById('start-btn');
const guessInput = document.getElementById('guess-input');
const submitBtn = document.getElementById('submit-btn');
const scrambledTilesEl = document.getElementById('scrambled-tiles-container');
const feedbackEl = document.getElementById('feedback');
const timerDisplay = document.getElementById('timer-display');
const scoreDisplay = document.getElementById('score-display');
const streakDisplay = document.getElementById('streak-display');
const levelDisplay = document.getElementById('level-display');
const comboDisplay = document.getElementById('combo-display');
const xpFill = document.getElementById('xp-fill');
const xpText = document.getElementById('xp-text');
const hintBtn = document.getElementById('hint-btn');
const revealBtn = document.getElementById('reveal-btn');
const skipBtn = document.getElementById('skip-btn');
const hintModal = document.getElementById('hint-modal');
const hintText = document.getElementById('hint-text');
const definitionText = document.getElementById('definition-text');
const categoryBadge = document.getElementById('category-badge');
const themeToggle = document.getElementById('theme-toggle');
const soundToggle = document.getElementById('sound-toggle');
const playAgainBtn = document.getElementById('play-again-btn');
const mainMenuBtn = document.getElementById('main-menu-btn');
const pauseBtn = document.getElementById('pause-btn');
const pauseModal = document.getElementById('pause-modal');
const resumeBtn = document.getElementById('resume-btn');
const restartBtn = document.getElementById('restart-btn');
const returnFromPauseBtn = document.getElementById('return-from-pause-btn');
const returnMenuBtn = document.getElementById('return-menu-btn');
const returnConfirmModal = document.getElementById('return-confirm-modal');
const confirmResumeBtn = document.getElementById('confirm-resume-btn');
const confirmReturnBtn = document.getElementById('confirm-return-btn');
const progressDisplay = document.getElementById('progress-number');
const timeBarFill = document.getElementById('timer-fill');
const infoCategoryEl = document.getElementById('playing-category');
const infoDifficultyEl = document.getElementById('playing-difficulty');
const landingThemeToggle = document.getElementById('landing-theme-toggle');
const achievementsModal = document.getElementById('achievements-modal');
const achievementsGridEl = document.getElementById('achievements-modal-grid');
const achievementsCountEl = document.getElementById('achievements-progress-count');

let gameTimer = null;

// ── Persistent Achievements Storage ──
function getUnlockedAchievements() {
  try {
    return JSON.parse(localStorage.getItem('scribble-achievements') || '[]');
  } catch (e) { return []; }
}

function saveUnlockedAchievements(ids) {
  localStorage.setItem('scribble-achievements', JSON.stringify(ids));
}

function unlockAchievement(id) {
  const unlocked = getUnlockedAchievements();
  if (!unlocked.includes(id)) {
    unlocked.push(id);
    saveUnlockedAchievements(unlocked);
    // Find and show achievement notification
    const ach = ALL_ACHIEVEMENTS.find(a => a.id === id);
    if (ach) showAchievement(ach.name, ach.desc);
    return true;
  }
  return false;
}

function checkAndUnlockAchievements() {
  let unlocked = getUnlockedAchievements();

  // First word solved -> "First Steps"
  if (!unlocked.includes('first_word') && gameState.correctAnswers >= 1) {
    unlockAchievement('first_word');
  }
  // 5 correct -> "Word Wizard"
  if (gameState.correctAnswers >= 5) unlockAchievement('word_wizard');
  // 10 correct -> "Perfect Ten"
  if (gameState.correctAnswers >= 10) unlockAchievement('perfect_ten');
  // Streak 3 -> "Combo King"
  if (gameState.bestStreak >= 3) unlockAchievement('combo_king');
  // Streak 5 -> "On Fire"
  if (gameState.bestStreak >= 5) unlockAchievement('on_fire');
  // Score 500 -> "Point Collector"
  if (gameState.score >= 500) unlockAchievement('point_collector');
  // Score 1000 -> "High Roller"
  if (gameState.score >= 1000) unlockAchievement('high_roller');
  // Level 2 -> "Level Up"
  if (gameState.level >= 2) unlockAchievement('level_up');
  // Level 3 -> "Rising Star"
  if (gameState.level >= 3) unlockAchievement('rising_star');
  // Answer with 15+ seconds left -> "Speed Demon"
  if (gameState.timeLeft >= 15 && gameState.correctAnswers > 0) unlockAchievement('speed_demon');
  // Complete game without hints -> "No Hints Needed"
  if (!gameState.hintsUsedThisGame && gameState.correctAnswers >= 1) unlockAchievement('no_hints');
  // Complete all 10 words with no skips -> "Perfectionist"
  if (!gameState.skippedThisGame && gameState.correctAnswers >= gameState.totalWordGoal) unlockAchievement('perfectionist');
}

// ── Init ──
document.addEventListener('DOMContentLoaded', () => {
  setupEventListeners();
  loadTheme();
  refreshLandingStats();
});

function setupEventListeners() {
  categoryBtns.forEach(btn => btn.addEventListener('click', selectCategory));
  difficultyBtns.forEach(btn => btn.addEventListener('click', selectDifficulty));

  startBtn.addEventListener('click', startGame);
  submitBtn.addEventListener('click', submitGuess);
  guessInput.addEventListener('keypress', e => { if (e.key === 'Enter') submitGuess(); });

  hintBtn.addEventListener('click', showHint);
  revealBtn.addEventListener('click', revealLetter);
  skipBtn.addEventListener('click', skipWord);

  // Close hint modal
  hintModal.addEventListener('click', e => {
    if (e.target === hintModal || e.target.classList.contains('modal-close')) closeModal(hintModal);
  });

  // Theme toggles (both landing and game)
  themeToggle.addEventListener('click', toggleTheme);
  if (landingThemeToggle) landingThemeToggle.addEventListener('click', toggleTheme);

  soundToggle.addEventListener('click', toggleSound);

  playAgainBtn.addEventListener('click', resetAndReturnToMenu);
  mainMenuBtn.addEventListener('click', resetAndReturnToMenu);

  pauseBtn.addEventListener('click', pauseGame);
  resumeBtn.addEventListener('click', resumeGame);
  restartBtn.addEventListener('click', restartGame);
  returnFromPauseBtn.addEventListener('click', showReturnConfirmation);
  returnMenuBtn.addEventListener('click', showReturnConfirmation);
  confirmResumeBtn.addEventListener('click', resumeGame);
  confirmReturnBtn.addEventListener('click', returnToMenu);

  // Close modals on backdrop click
  pauseModal.addEventListener('click', e => { if (e.target === pauseModal) { closeModal(pauseModal); resumeGame(); } });
  returnConfirmModal.addEventListener('click', e => { if (e.target === returnConfirmModal) { closeModal(returnConfirmModal); resumeGame(); } });

  // Achievements modal
  const achievementStatCard = document.querySelector('.hero-stat-card .fa-trophy')?.closest('.hero-stat-card');
  if (achievementStatCard) {
    achievementStatCard.style.cursor = 'pointer';
    achievementStatCard.addEventListener('click', openAchievementsModal);
  } else {
    // Fallback: try to find the stat card by looking for the trophy icon parent
    document.querySelectorAll('.hero-stat-card').forEach(card => {
      if (card.querySelector('.fa-trophy')) {
        card.style.cursor = 'pointer';
        card.addEventListener('click', openAchievementsModal);
      }
    });
  }

  // Achievements modal close
  if (achievementsModal) {
    achievementsModal.addEventListener('click', e => {
      if (e.target === achievementsModal || e.target.classList.contains('modal-close')) closeModal(achievementsModal);
    });
  }

  // ESC key handler
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (achievementsModal?.classList.contains('active')) { closeModal(achievementsModal); return; }
      if (returnConfirmModal.classList.contains('active')) { closeModal(returnConfirmModal); resumeGame(); return; }
      if (pauseModal.classList.contains('active')) { closeModal(pauseModal); resumeGame(); return; }
      if (hintModal.classList.contains('active')) { closeModal(hintModal); return; }
      if (gameState.gameActive && !gameState.isPaused) { pauseGame(); return; }
    }
  });
}

function openAchievementsModal() {
  if (!achievementsModal) return;
  const unlocked = getUnlockedAchievements();
  const total = ALL_ACHIEVEMENTS.length;

  // Update count
  if (achievementsCountEl) {
    achievementsCountEl.innerHTML = `<span>${unlocked.length}</span> / ${total}`;
  }

  // Render achievements grid
  if (achievementsGridEl) {
    achievementsGridEl.innerHTML = ALL_ACHIEVEMENTS.map(ach => {
      const isUnlocked = unlocked.includes(ach.id);
      return `
        <div class="ach-modal-card ${isUnlocked ? 'unlocked' : 'locked'}">
          <div class="ach-modal-icon"><i class="fas ${ach.icon}"></i></div>
          <div class="ach-modal-info">
            <div class="ach-modal-name">${ach.name}</div>
            <div class="ach-modal-desc">${ach.desc}</div>
          </div>
        </div>
      `;
    }).join('');
  }

  openModal(achievementsModal);
}

function openModal(modal) { modal.classList.add('active'); }
function closeModal(modal) { modal.classList.remove('active'); }

function selectCategory(e) {
  const btn = e.currentTarget;
  categoryBtns.forEach(b => b.classList.remove('active', 'selected'));
  btn.classList.add('active', 'selected');
  gameState.selectedCategory = btn.dataset.category;
  checkGameReady();
}

function selectDifficulty(e) {
  const btn = e.currentTarget;
  difficultyBtns.forEach(b => b.classList.remove('active', 'selected'));
  btn.classList.add('active', 'selected');
  gameState.selectedDifficulty = btn.dataset.difficulty;
  checkGameReady();
}

function checkGameReady() {
  startBtn.disabled = !gameState.selectedCategory || !gameState.selectedDifficulty;
}

function scrambleWord(word) {
  const arr = word.toUpperCase().split('');
  let scrambled;
  let attempts = 0;
  do {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    scrambled = arr.join('');
    attempts++;
  } while (scrambled === word.toUpperCase() && attempts < 20);
  return scrambled;
}

function startGame() {
  const allWords = [...WORDS[gameState.selectedCategory]];
  // Shuffle for variety
  for (let i = allWords.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [allWords[i], allWords[j]] = [allWords[j], allWords[i]];
  }
  gameState.wordsQueue = allWords.slice(0, gameState.totalWordGoal);

  gameState.score = 0;
  gameState.streak = 0;
  gameState.level = 1;
  gameState.xp = 0;
  gameState.correctAnswers = 0;
  gameState.bestStreak = 0;
  gameState.combo = 1;
  gameState.totalXP = 0;
  gameState.currentWordIndex = 0;
  gameState.wordsSolved = 0;
  gameState.gameActive = true;
  gameState.isPaused = false;
  gameState.timeLeft = DIFFICULTY_TIMES[gameState.selectedDifficulty];
  gameState.totalTime = gameState.timeLeft;
  gameState.revealedLetters = [];
  gameState.hintUsed = false;
  gameState.hintsUsedThisGame = false;
  gameState.skippedThisGame = false;
  gameState.answeredFast = false;

  // Scroll to top so user sees the nav + content from the top
  window.scrollTo({ top: 0, behavior: 'instant' });

  landingScreen.classList.remove('active');
  gameplayScreen.classList.add('active');

  // Update info panel
  const categoryNames = { animals:'Animals', food:'Food', technology:'Technology', sports:'Sports', science:'Science', nature:'Nature', movies:'Movies', history:'History' };
  const difficultyNames = { easy:'Easy', medium:'Medium', hard:'Hard', expert:'Expert' };
  const catName = categoryNames[gameState.selectedCategory];
  const diffName = difficultyNames[gameState.selectedDifficulty];

  if (categoryBadge) categoryBadge.textContent = catName;
  if (infoCategoryEl) infoCategoryEl.textContent = catName;
  if (infoDifficultyEl) infoDifficultyEl.textContent = diffName + ' Difficulty';

  loadNewWord();
  startTimer();
  updateDisplay();
}

function loadNewWord() {
  if (gameState.currentWordIndex >= gameState.wordsQueue.length) {
    endGame();
    return;
  }

  gameState.currentWord = gameState.wordsQueue[gameState.currentWordIndex];
  gameState.revealedLetters = [];
  gameState.hintUsed = false;
  gameState.scrambledWord = scrambleWord(gameState.currentWord.word);

  renderTiles(gameState.scrambledWord);
  guessInput.value = '';
  guessInput.classList.remove('correct', 'incorrect');
  feedbackEl.textContent = '';
  feedbackEl.className = 'feedback';
  guessInput.focus();
  updateProgress();
}

function renderTiles(word) {
  scrambledTilesEl.innerHTML = '';
  word.split('').forEach((letter, i) => {
    const tile = document.createElement('div');
    tile.className = 'letter-tile';
    tile.textContent = letter;
    tile.style.animationDelay = (i * 0.05) + 's';
    if (gameState.revealedLetters.includes(i)) tile.classList.add('revealed');
    scrambledTilesEl.appendChild(tile);
  });
}

function updateProgress() {
  if (progressDisplay) progressDisplay.textContent = gameState.currentWordIndex + 1;
}

function startTimer() {
  if (gameTimer) clearInterval(gameTimer);
  gameTimer = setInterval(() => {
    if (gameState.isPaused) return;
    gameState.timeLeft--;
    updateDisplay();
    if (gameState.timeLeft <= 0) {
      clearInterval(gameTimer);
      endGame();
    }
  }, 1000);
}

function updateDisplay() {
  if (scoreDisplay) scoreDisplay.textContent = gameState.score;
  if (streakDisplay) streakDisplay.textContent = gameState.streak;
  if (levelDisplay) levelDisplay.textContent = gameState.level;
  if (comboDisplay) comboDisplay.textContent = gameState.combo + 'x';
  if (timerDisplay) timerDisplay.textContent = gameState.timeLeft + 's';

  // Time bar
  if (timeBarFill) {
    const pct = Math.max(0, (gameState.timeLeft / gameState.totalTime) * 100);
    timeBarFill.style.width = pct + '%';
    timeBarFill.style.background = pct > 50 ? 'var(--accent-primary)' : pct > 25 ? '#f59e0b' : '#ef4444';
  }

  // XP bar
  const currentLevelXP = XP_LEVELS[Math.min(gameState.level - 1, XP_LEVELS.length - 1)];
  const xpPct = Math.min(100, (gameState.xp / currentLevelXP) * 100);
  if (xpFill) xpFill.style.width = xpPct + '%';
  if (xpText) xpText.textContent = gameState.xp + '/' + currentLevelXP + ' XP';
}

function submitGuess() {
  if (!gameState.gameActive || gameState.isPaused) return;
  const guess = guessInput.value.trim().toLowerCase();
  if (!guess) return;

  if (guess === gameState.currentWord.word.toLowerCase()) {
    correctAnswer();
  } else {
    wrongAnswer();
  }
}

function correctAnswer() {
  // Track fast answer
  if (gameState.timeLeft >= 15) gameState.answeredFast = true;

  gameState.correctAnswers++;
  gameState.wordsSolved++;
  gameState.streak++;
  gameState.bestStreak = Math.max(gameState.bestStreak, gameState.streak);

  const basePoints = 100;
  const timeBonus = Math.floor((gameState.timeLeft / gameState.totalTime) * 50);
  const streakBonus = gameState.streak * 10;
  const totalPoints = Math.round((basePoints + timeBonus + streakBonus) * gameState.combo);

  gameState.score += totalPoints;
  const xpEarned = 20 * gameState.combo;
  gameState.xp += xpEarned;
  gameState.totalXP += xpEarned;

  if (gameState.combo < 5) gameState.combo++;

  // Streak milestone combos
  if (gameState.streak === 3) showAchievement('Combo Unlocked!', '3-word streak — combo multiplier active!');
  if (gameState.streak === 5) showAchievement('On Fire! 🔥', 'You\'re on a 5-word streak!');

  feedbackEl.textContent = `✓ Correct! +${totalPoints} pts`;
  feedbackEl.className = 'feedback correct';
  guessInput.classList.add('correct');
  guessInput.classList.remove('incorrect');

  playSound('correct');
  checkLevelUp();

  // Reset timer on correct (bonus for each correct answer)
  gameState.timeLeft = gameState.totalTime;

  setTimeout(() => {
    gameState.currentWordIndex++;
    if (gameState.currentWordIndex >= gameState.totalWordGoal) {
      endGame();
    } else {
      loadNewWord();
      updateDisplay();
    }
  }, 900);
}

function wrongAnswer() {
  gameState.streak = 0;
  gameState.combo = 1;
  feedbackEl.textContent = '✗ Wrong! Try again.';
  feedbackEl.className = 'feedback wrong';
  guessInput.classList.add('incorrect');
  guessInput.classList.remove('correct');
  playSound('wrong');

  setTimeout(() => {
    guessInput.value = '';
    guessInput.classList.remove('incorrect');
  }, 500);
}

function showHint() {
  if (gameState.hintUsed) {
    feedbackEl.textContent = 'Hint already used for this word!';
    feedbackEl.className = 'feedback wrong';
    return;
  }
  gameState.hintUsed = true;
  gameState.hintsUsedThisGame = true;
  gameState.score = Math.max(0, gameState.score - 10);

  hintText.textContent = gameState.currentWord.hint;
  definitionText.textContent = gameState.currentWord.definition;
  openModal(hintModal);

  updateDisplay();
  playSound('hint');
}

function revealLetter() {
  const word = gameState.currentWord.word;
  if (gameState.revealedLetters.length >= word.length) {
    feedbackEl.textContent = 'All letters already revealed!';
    feedbackEl.className = 'feedback wrong';
    return;
  }

  gameState.score = Math.max(0, gameState.score - 5);

  const unrevealed = [];
  for (let i = 0; i < word.length; i++) {
    if (!gameState.revealedLetters.includes(i)) unrevealed.push(i);
  }

  if (unrevealed.length > 0) {
    const idx = unrevealed[Math.floor(Math.random() * unrevealed.length)];
    gameState.revealedLetters.push(idx);
    updateRevealedTiles();
  }

  updateDisplay();
  playSound('reveal');
}

function updateRevealedTiles() {
  const word = gameState.currentWord.word.toUpperCase();
  const tiles = scrambledTilesEl.querySelectorAll('.letter-tile');
  // The tiles show the scrambled word. We reveal actual word letters.
  // Show the partial answer using underscores for unrevealed positions
  // Replace scrambled display with answer overlay
  const scrambled = gameState.scrambledWord.split('');
  tiles.forEach((tile, i) => {
    if (gameState.revealedLetters.includes(i)) {
      // Show the actual word letter at position i of the original word
      tile.textContent = word[i] || scrambled[i];
      tile.classList.add('revealed');
    }
  });
  // Also show hint in feedback
  const revealed = gameState.revealedLetters.length;
  feedbackEl.textContent = `Letter ${revealed} revealed! (-5 pts)`;
  feedbackEl.className = 'feedback';
}

function skipWord() {
  gameState.score = Math.max(0, gameState.score - 25);
  gameState.streak = 0;
  gameState.combo = 1;
  gameState.skippedThisGame = true;

  feedbackEl.textContent = `Word was: ${gameState.currentWord.word.toUpperCase()}`;
  feedbackEl.className = 'feedback wrong';
  playSound('skip');

  setTimeout(() => {
    gameState.currentWordIndex++;
    if (gameState.currentWordIndex >= gameState.totalWordGoal) {
      endGame();
    } else {
      loadNewWord();
      updateDisplay();
    }
  }, 1500);
}

function checkLevelUp() {
  const xpRequired = XP_LEVELS[Math.min(gameState.level - 1, XP_LEVELS.length - 1)];
  if (gameState.xp >= xpRequired) {
    gameState.xp -= xpRequired;
    gameState.level++;
    showAchievement(`Level ${gameState.level} Reached!`, 'You leveled up! Keep it up.');
    playSound('levelup');
  }
}

function endGame() {
  gameState.gameActive = false;
  gameState.isPaused = false;
  clearInterval(gameTimer);

  closeModal(pauseModal);
  closeModal(returnConfirmModal);
  closeModal(hintModal);

  // Check and unlock persistent achievements before showing results
  checkAndUnlockAchievements();

  gameplayScreen.classList.remove('active');
  resultsScreen.classList.add('active');

  document.getElementById('final-score').textContent = gameState.score;
  document.getElementById('correct-answers').textContent = gameState.correctAnswers;
  document.getElementById('best-streak').textContent = gameState.bestStreak;
  document.getElementById('xp-earned').textContent = gameState.totalXP + gameState.xp;
  document.getElementById('level-reached').textContent = gameState.level;

  generateAchievements();
  persistStats();
}

function generateAchievements() {
  const achievementsList = document.getElementById('achievements-list');
  const achievements = [];
  const unlocked = getUnlockedAchievements();

  // Only show achievements from the persistent list that were earned this session
  // For the results page, we'll show ALL unlocked achievements
  unlocked.forEach(id => {
    const ach = ALL_ACHIEVEMENTS.find(a => a.id === id);
    if (ach) achievements.push(ach);
  });

  if (achievements.length === 0) {
    achievementsList.innerHTML = '<p class="empty-state">No achievements unlocked yet. Keep playing!</p>';
  } else {
    achievementsList.innerHTML = achievements
      .map(a => `<div class="achievement-card"><div class="achievement-card-icon"><i class="fas ${a.icon}"></i></div><div class="achievement-card-name">${a.name}</div><div class="achievement-card-desc">${a.desc}</div></div>`)
      .join('');
  }
}

function showAchievement(name, description) {
  const notification = document.getElementById('achievement-notification');
  document.getElementById('achievement-name').textContent = name;
  document.getElementById('achievement-description').textContent = description;
  notification.classList.add('show');
  setTimeout(() => notification.classList.remove('show'), 3000);
}

function toggleTheme() {
  gameState.themeMode = gameState.themeMode === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', gameState.themeMode);
  localStorage.setItem('theme', gameState.themeMode);
  // Update icon on both buttons
  const isDark = gameState.themeMode === 'dark';
  [themeToggle, landingThemeToggle].forEach(btn => {
    if (!btn) return;
    const icon = btn.querySelector('i');
    if (icon) { icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon'; }
  });
}

function loadTheme() {
  const saved = localStorage.getItem('theme') || 'light';
  gameState.themeMode = saved;
  document.documentElement.setAttribute('data-theme', saved);
  const isDark = saved === 'dark';
  [themeToggle, landingThemeToggle].forEach(btn => {
    if (!btn) return;
    const icon = btn.querySelector('i');
    if (icon) icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
  });
}

function toggleSound() {
  gameState.soundEnabled = !gameState.soundEnabled;
  const icon = soundToggle.querySelector('i');
  if (icon) icon.className = gameState.soundEnabled ? 'fas fa-volume-up' : 'fas fa-volume-xmark';
}

function playSound(type) {
  if (!gameState.soundEnabled) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    gain.gain.setValueAtTime(0.15, ctx.currentTime);

    const configs = {
      correct:  { freq: 880, dur: 0.25, ramp: 0.25 },
      wrong:    { freq: 280, dur: 0.2,  ramp: 0.2  },
      hint:     { freq: 600, dur: 0.2,  ramp: 0.2  },
      reveal:   { freq: 720, dur: 0.15, ramp: 0.15 },
      skip:     { freq: 380, dur: 0.25, ramp: 0.25 },
      levelup:  { freq: 1047, dur: 0.4, ramp: 0.4  },
      click:    { freq: 500, dur: 0.1,  ramp: 0.1  },
    };

    const cfg = configs[type] || configs.click;
    osc.frequency.value = cfg.freq;
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + cfg.ramp);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + cfg.dur);
  } catch(e) { /* audio not available */ }
}

function resetAndReturnToMenu() {
  resultsScreen.classList.remove('active');
  landingScreen.classList.add('active');
  categoryBtns.forEach(b => b.classList.remove('active', 'selected'));
  difficultyBtns.forEach(b => b.classList.remove('active', 'selected'));
  gameState.selectedCategory = null;
  gameState.selectedDifficulty = null;
  startBtn.disabled = true;
  clearInterval(gameTimer);
  refreshLandingStats();
}

function pauseGame() {
  if (!gameState.gameActive || gameState.isPaused) return;
  gameState.isPaused = true;
  clearInterval(gameTimer);
  openModal(pauseModal);
  playSound('click');
}

function resumeGame() {
  gameState.isPaused = false;
  closeModal(pauseModal);
  closeModal(returnConfirmModal);
  if (gameState.gameActive) {
    startTimer();
    guessInput.focus();
  }
  playSound('click');
}

function restartGame() {
  gameState.revealedLetters = [];
  gameState.hintUsed = false;
  closeModal(pauseModal);
  gameState.isPaused = false;
  gameState.timeLeft = gameState.totalTime;
  loadNewWord();
  updateDisplay();
  startTimer();
  guessInput.focus();
  playSound('click');
}

function showReturnConfirmation() {
  closeModal(pauseModal);
  openModal(returnConfirmModal);
  playSound('click');
}

function returnToMenu() {
  gameState.gameActive = false;
  gameState.isPaused = false;
  clearInterval(gameTimer);
  closeModal(returnConfirmModal);
  closeModal(pauseModal);
  closeModal(hintModal);

  resultsScreen.classList.remove('active');
  gameplayScreen.classList.remove('active');
  landingScreen.classList.add('active');

  categoryBtns.forEach(b => b.classList.remove('active', 'selected'));
  difficultyBtns.forEach(b => b.classList.remove('active', 'selected'));
  gameState.selectedCategory = null;
  gameState.selectedDifficulty = null;
  startBtn.disabled = true;
  refreshLandingStats();
  playSound('click');
}

function refreshLandingStats() {
  // Read persistent stats from localStorage
  try {
    const stats = JSON.parse(localStorage.getItem('scribble-stats') || '{}');
    const level = stats.level || 1;
    const achievements = getUnlockedAchievements().length;
    const wordsSolved = stats.wordsSolved || 0;

    const navLevel = document.getElementById('nav-level');
    const navAchievements = document.getElementById('nav-achievements');
    const heroLevelStat = document.getElementById('hero-level-stat');
    const heroAchievementsStat = document.getElementById('hero-achievements-stat');
    const heroWordsSolved = document.getElementById('hero-words-solved');

    if (navLevel) navLevel.textContent = level;
    if (navAchievements) navAchievements.textContent = Math.min(achievements, ALL_ACHIEVEMENTS.length);
    if (heroLevelStat) heroLevelStat.textContent = level;
    if (heroAchievementsStat) heroAchievementsStat.textContent = Math.min(achievements, ALL_ACHIEVEMENTS.length);
    if (heroWordsSolved) heroWordsSolved.textContent = wordsSolved;
  } catch (e) { /* ignore */ }
}

function persistStats() {
  try {
    const unlocked = getUnlockedAchievements();
    const totalWords = (parseInt(localStorage.getItem('scribble-words') || '0')) + gameState.wordsSolved;
    const stats = {
      level: gameState.level,
      achievements: unlocked.length,
      wordsSolved: totalWords
    };
    localStorage.setItem('scribble-stats', JSON.stringify(stats));
    localStorage.setItem('scribble-words', String(totalWords));
  } catch (e) { /* ignore */ }
}
