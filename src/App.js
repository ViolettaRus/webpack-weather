import './styles/main.scss';

class WeatherSoundsApp {
  constructor() {
    this.currentSound = null;
    this.isPlaying = false;
    this.volume = 30;
    this.audio = null;
    
    this.sounds = {
      summer: {
        id: 'summer',
        name: 'Summer',
        audio: 'assets/sounds/summer.mp3',
        background: 'assets/summer-bg.jpg'
      },
      rain: {
        id: 'rain',
        name: 'Rain',
        audio: 'assets/sounds/rain.mp3',
        background: 'assets/rainy-bg.jpg'
      },
      winter: {
        id: 'winter',
        name: 'Winter',
        audio: 'assets/sounds/winter.mp3',
        background: 'assets/winter-bg.jpg'
      }
    };
    
    this.init();
  }
  
  init() {
    this.setupEventListeners();
    this.setupVolumeSlider();
    this.setButtonBackgrounds();
    this.setBackground('assets/summer-bg.jpg'); // Default background
    this.setTitle('Weather Sounds'); // Default title
  }
  
  setupEventListeners() {
    const soundButtons = document.querySelectorAll('.sound-btn');
    
    soundButtons.forEach(button => {
      button.addEventListener('click', (e) => {
        const soundId = e.currentTarget.dataset.sound;
        this.handleSoundClick(soundId);
      });
    });
  }
  
  setupVolumeSlider() {
    const volumeSlider = document.getElementById('volume-slider');
    
    volumeSlider.addEventListener('input', (e) => {
      this.volume = parseInt(e.target.value);
      if (this.audio) {
        this.audio.volume = this.volume / 100;
      }
    });
  }
  
  handleSoundClick(soundId) {
    const sound = this.sounds[soundId];
    
    if (this.currentSound === soundId && this.isPlaying) {
      // Pause current sound
      this.pauseSound();
    } else if (this.currentSound === soundId && !this.isPlaying) {
      // Resume sound
      this.resumeSound();
    } else {
      // Play new sound
      this.playSound(sound);
    }
  }
  
  playSound(sound) {
    // Stop current audio if playing
    if (this.audio) {
      this.audio.pause();
      this.audio = null;
    }
    
    // Remove active class from all buttons
    document.querySelectorAll('.sound-btn').forEach(btn => {
      btn.classList.remove('active');
    });
    
    // Create new audio
    this.audio = new Audio(sound.audio);
    this.audio.volume = this.volume / 100;
    this.audio.loop = true;
    
    // Set up audio event listeners
    this.audio.addEventListener('canplaythrough', () => {
      this.audio.play().then(() => {
        this.currentSound = sound.id;
        this.isPlaying = true;
        this.setBackground(sound.background);
        this.setTitle(sound.name);
        this.setPageTitle(sound.name);
        this.updateButtonStates();
      }).catch(error => {
        // eslint-disable-next-line no-console
        console.error('Error playing audio:', error);
        alert(`Error loading audio file: ${sound.audio}. Please check if the file exists.`);
      });
    });
    
    this.audio.addEventListener('error', (e) => {
      // eslint-disable-next-line no-console
      console.error('Audio error:', e);
      alert(`Error loading audio file: ${sound.audio}. Please check if the file exists.`);
    });
  }
  
  pauseSound() {
    if (this.audio) {
      this.audio.pause();
      this.isPlaying = false;
      this.setTitle(`${this.sounds[this.currentSound].name} (Paused)`);
      this.setPageTitle(`${this.sounds[this.currentSound].name} (Paused)`);
      this.updateButtonStates();
    }
  }
  
  resumeSound() {
    if (this.audio) {
      this.audio.play().then(() => {
        this.isPlaying = true;
        this.setTitle(this.sounds[this.currentSound].name);
        this.setPageTitle(this.sounds[this.currentSound].name);
        this.updateButtonStates();
      }).catch(error => {
        // eslint-disable-next-line no-console
        console.error('Error resuming audio:', error);
      });
    }
  }
  
  updateButtonStates() {
    document.querySelectorAll('.sound-btn').forEach(button => {
      const soundId = button.dataset.sound;
      
      if (this.currentSound === soundId) {
        if (this.isPlaying) {
          button.classList.add('active');
        } else {
          button.classList.remove('active');
        }
      } else {
        button.classList.remove('active');
      }
    });
  }
  
  setButtonBackgrounds() {
    const summerBtn = document.querySelector('[data-sound="summer"]');
    const rainBtn = document.querySelector('[data-sound="rain"]');
    const winterBtn = document.querySelector('[data-sound="winter"]');
    
    if (summerBtn) {
      summerBtn.style.backgroundImage = 'url(assets/summer-bg.jpg)';
    }
    if (rainBtn) {
      rainBtn.style.backgroundImage = 'url(assets/rainy-bg.jpg)';
    }
    if (winterBtn) {
      winterBtn.style.backgroundImage = 'url(assets/winter-bg.jpg)';
    }
  }
  
  setBackground(backgroundPath) {
    const app = document.getElementById('app');
    app.style.backgroundImage = `url(${backgroundPath})`;
  }
  
  setTitle(title) {
    document.title = `${title} - Weather Sounds`;
  }
  
  setPageTitle(title) {
    const pageTitle = document.querySelector('.title');
    if (pageTitle) {
      // Добавляем анимацию исчезновения
      pageTitle.style.opacity = '0';
      pageTitle.style.transform = 'translateY(-10px)';
      
      setTimeout(() => {
        pageTitle.textContent = title;
        // Возвращаем анимацию появления
        pageTitle.style.opacity = '1';
        pageTitle.style.transform = 'translateY(0)';
      }, 150);
    }
  }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new WeatherSoundsApp();
});