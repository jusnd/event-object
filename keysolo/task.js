class Game {
  constructor(container) {
    this.container = container;
    this.wordElement = container.querySelector('.word');
    this.winsElement = container.querySelector('.status__wins');
    this.lossElement = container.querySelector('.status__loss');

    this.reset();

    this.registerEvents();
  }

  reset() {
    this.setNewWord();
    this.winsElement.textContent = '0';
    this.lossElement.textContent = '0';
  }

  registerEvents() {
    document.addEventListener('keyup', (e) => {
      if (!this.currentSymbol) return;

      const entered = e.key.toLowerCase();
      const current = this.currentSymbol.textContent.toLowerCase();

      if (entered === current) {
        this.success();
      } else {
        this.fail();
      }
    });
  }

  success() {
    this.currentSymbol.classList.add('symbol_correct');
    this.currentSymbol.classList.remove('symbol_current');

    this.currentSymbol = this.currentSymbol.nextElementSibling;

    if (this.currentSymbol) {
      this.currentSymbol.classList.add('symbol_current');
    } else {
      this.winsElement.textContent = +this.winsElement.textContent + 1;

      if (+this.winsElement.textContent === 10) {
        alert('Победа!');
        this.reset();
      } else {
        this.setNewWord();
      }
    }
  }

  fail() {
    this.lossElement.textContent = +this.lossElement.textContent + 1;

    if (+this.lossElement.textContent === 5) {
      alert('Вы проиграли!');
      this.reset();
    } else {
      this.setNewWord();
    }
  }

  setNewWord() {
    const word = this.getWord();
    this.renderWord(word);
  }

  getWord() {
    const words = [
      'bob', 'awesome', 'netology', 'hello', 'kitty', 'rock',
      'youtube', 'popcorn', 'cinema', 'love', 'javascript'
    ];
    return words[Math.floor(Math.random() * words.length)];
  }

  renderWord(word) {
    const html = [...word]
      .map((char, i) => `<span class="symbol ${i === 0 ? 'symbol_current' : ''}">${char}</span>`)
      .join('');
    
    this.wordElement.innerHTML = html;
    this.currentSymbol = this.wordElement.querySelector('.symbol_current');
  }
}

new Game(document.getElementById('game'));