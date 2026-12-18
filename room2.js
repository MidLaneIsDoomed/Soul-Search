class MemoryPuzzle {
    constructor(containerId, options = {}) {
      this.container = document.getElementById(containerId);
      
      // Konfiguration (Lätt att ändra per nivå)
      this.rows = options.rows || 6;          // T.ex. 5, 6, 8, 10
      this.cols = options.cols || 6;          // T.ex. 5, 6, 8, 10
      this.maxMistakes = options.maxMistakes || 5;
      
      // Lista med sökvägar till era bilder (behöver minst (rows*cols)/2 st bilder)
      // Om färre bilder skickas in återanvänds de automatiskt för att fylla brädet
      this.imagePool = options.images || [];
      
      // Event-callbacks för ert progressionssystem
      this.onSolve = options.onSolve || (() => console.log('Memory klarat!'));
      this.onFail = options.onFail || (() => console.log('För många fel!'));
      this.onMistake = options.onMistake || ((mistakesLeft) => console.log(`Fel! Kvar: ${mistakesLeft}`));
  
      this.flippedCards = [];
      this.matchedPairs = 0;
      this.mistakes = 0;
      this.isLocked = false;
      this.isGameOver = false;
  
      this.init();
    }
  
    init() {
      this.container.innerHTML = '';
      this.flippedCards = [];
      this.matchedPairs = 0;
      this.mistakes = 0;
      this.isLocked = false;
      this.isGameOver = false;
  
      // Sätt CSS Grid-dimensioner dynamiskt
      this.container.style.gridTemplateColumns = `repeat(${this.cols}, 1fr)`;
      this.container.style.gridTemplateRows = `repeat(${this.rows}, 1fr)`;
  
      const totalTiles = this.rows * this.cols;
      const hasBlocker = totalTiles % 2 !== 0; // T.ex. 5x5 = 25 rutor -> 1 blockerare i mitten
      this.totalPairs = Math.floor(totalTiles / 2);
  
      // Skapa par av bild-ID:n
      let deck = [];
      for (let i = 0; i < this.totalPairs; i++) {
        // Hämtar bild från er array (loopar runt om ni har färre bilder än antal par)
        const imgSrc = this.imagePool[i % this.imagePool.length];
        deck.push({ pairId: i, imgSrc });
        deck.push({ pairId: i, imgSrc });
      }
  
      // Blanda kortleken (Fisher-Yates shuffle)
      for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
      }
  
      // Placera ut korten (och eventuellt en blockerare i mitten vid udda antal)
      const middleIndex = Math.floor(totalTiles / 2);
      let deckIndex = 0;
  
      for (let i = 0; i < totalTiles; i++) {
        if (hasBlocker && i === middleIndex) {
          const blocker = document.createElement('div');
          blocker.className = 'memory-card blocker';
          this.container.appendChild(blocker);
          continue;
        }
  
        const cardData = deck[deckIndex++];
        const cardEl = this.createCardElement(cardData);
        this.container.appendChild(cardEl);
      }
    }
  
    createCardElement(cardData) {
      const card = document.createElement('div');
      card.className = 'memory-card';
      card.dataset.pairId = cardData.pairId;
  
      card.innerHTML = `
        <div class="card-face card-back"></div>
        <div class="card-face card-front">
          <img src="${cardData.imgSrc}" alt="Memory bricka" draggable="false" />
        </div>
      `;
  
      card.addEventListener('click', () => this.handleCardClick(card));
      return card;
    }
  
    handleCardClick(card) {
      // Ignorera klick om spelet är låst, slut, eller kortet redan är vänt/matchat
      if (
        this.isLocked ||
        this.isGameOver ||
        card.classList.contains('flipped') ||
        card.classList.contains('matched')
      ) {
        return;
      }
  
      card.classList.add('flipped');
      this.flippedCards.push(card);
  
      if (this.flippedCards.length === 2) {
        this.checkForMatch();
      }
    }
  
    checkForMatch() {
      this.isLocked = true;
      const [card1, card2] = this.flippedCards;
      const isMatch = card1.dataset.pairId === card2.dataset.pairId;
  
      if (isMatch) {
        // Rätt par!
        setTimeout(() => {
          card1.classList.add('matched');
          card2.classList.add('matched');
          this.flippedCards = [];
          this.matchedPairs++;
          this.isLocked = false;
  
          // Kolla om alla par är hittade
          if (this.matchedPairs === this.totalPairs) {
            this.isGameOver = true;
            setTimeout(() => this.onSolve(), 300);
          }
        }, 300);
      } else {
        // Fel par -> Straffsystemet triggas
        this.mistakes++;
        const mistakesLeft = Math.max(0, this.maxMistakes - this.mistakes);
        
        card1.classList.add('wrong');
        card2.classList.add('wrong');
        
        // Meddela ert UI hur många försök som återstår
        this.onMistake(mistakesLeft, this.mistakes);
  
        setTimeout(() => {
          card1.classList.remove('flipped', 'wrong');
          card2.classList.remove('flipped', 'wrong');
          this.flippedCards = [];
          this.isLocked = false;
  
          // Kolla om spelaren förlorade
          if (this.mistakes >= this.maxMistakes) {
            this.isGameOver = true;
            this.onFail();
          }
        }, 850); // Tid spelaren hinner se bilderna innan de vänds tillbaka
      }
    }
  
    // Hjälpmetod om ni vill låta spelaren starta om banan direkt vid fail
    reset() {
      this.init();
    }
  }
  
  // ==========================================
  // EXEMPEL PÅ HUR NI ANVÄNDER PUSSLET I SPELET:
  // ==========================================
  
  // 1. Lägg in sökvägar till era egna ikoner/bilder här:
  const minaBilder = [
    'assets/puzzles/icon1.png',
    'assets/puzzles/icon2.png',
    'assets/puzzles/icon3.png',
    'assets/puzzles/icon4.png',
    'assets/puzzles/icon5.png',
    'assets/puzzles/icon6.png',
    'assets/puzzles/icon7.png',
    'assets/puzzles/icon8.png',
    'assets/puzzles/icon9.png',
    'assets/puzzles/icon10.png',
    'assets/puzzles/icon11.png',
    'assets/puzzles/icon12.png',
    'assets/puzzles/icon13.png',
    'assets/puzzles/icon14.png',
    'assets/puzzles/icon15.png',
    'assets/puzzles/icon16.png',
    'assets/puzzles/icon17.png',
    'assets/puzzles/icon18.png'
  ];
  
  // 2. Starta instansen med önskad storlek & svårighetsgrad:
  const memoryGame = new MemoryPuzzle('memoryGrid', {
    rows: 6,              // 6x6 = 36 brickor (18 par)
    cols: 6,
    maxMistakes: 5,       // Misslyckas efter 5 felgissningar
    images: minaBilder,
  
    onMistake: (mistakesLeft) => {
      // Uppdatera t.ex. era hjärtan/liv i ert eget UI
      console.log(`Fel gissning! Försök kvar: ${mistakesLeft}`);
    },
  
    onSolve: () => {
      // Lås upp nästa pussel i ert progressionssystem
      console.log('Alla par hittade! Nästa nivå upplåst.');
      document.querySelector(".memory-puzzle-container").style.display = "none";
    },
  
    onFail: () => {
      // Hantera förlust (t.ex. visa en "Försök igen"-knapp och kör memoryGame.reset())
      console.log('Du gissade fel 5 gånger! Försök igen.');
      memoryGame.reset();
    }
  }); 