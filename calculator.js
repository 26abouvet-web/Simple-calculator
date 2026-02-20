class Calculator {
  constructor() {
    this.expression = '';
    this.previousValue = '';
    this.operation = null;
    this.isDarkMode = false;
    this.angleMode = 'deg'; // 'deg' or 'rad'
    
    this.initializeEventListeners();
    this.loadThemePreference();
    this.updateDisplay();
  }

  initializeEventListeners() {
    // Number buttons
    document.querySelectorAll('.btn-number').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.handleNumber(e.target.dataset.number);
      });
    });

    // Operator buttons
    document.querySelectorAll('.btn-operator').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.handleOperator(e.target.dataset.operator);
      });
    });

    // Function buttons
    document.querySelectorAll('.btn-function').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.handleFunction(e.target.dataset.action);
      });
    });

    // Keyboard support
    document.addEventListener('keydown', (e) => this.handleKeyboard(e));
  }

  handleNumber(num) {
    // Prevent multiple decimal points
    if (num === '.' && this.expression.includes('.')) return;
    
    this.expression += num;
    this.updateDisplay();
  }

  handleOperator(op) {
    if (op === '=') {
      this.calculate();
    } else {
      if (this.expression) {
        this.previousValue = this.expression;
        this.operation = op;
        this.expression = '';
      }
    }
  }

  handleFunction(action) {
    switch(action) {
      case 'clear':
        this.clear();
        break;
      case 'delete':
        this.delete();
        break;
      case 'sin':
        this.handleTrigonometric('sin');
        break;
      case 'deg':
        this.toggleAngleMode();
        break;
      case 'toggleMode':
        this.toggleTheme();
        break;
    }
  }

  handleTrigonometric(func) {
    if (this.expression) {
      try {
        const num = parseFloat(this.expression);
        let angle = num;
        
        if (this.angleMode === 'deg') {
          angle = num * (Math.PI / 180);
        }
        
        let result;
        switch(func) {
          case 'sin':
            result = Math.sin(angle);
            break;
          default:
            result = num;
        }
        
        this.expression = this.formatResult(result);
        this.updateDisplay();
      } catch (e) {
        this.expression = 'Error';
        this.updateDisplay();
      }
    }
  }

  calculate() {
    if (this.previousValue && this.operation && this.expression) {
      try {
        const prev = parseFloat(this.previousValue);
        const current = parseFloat(this.expression);
        let result;

        switch(this.operation) {
          case '+':
            result = prev + current;
            break;
          case '-':
            result = prev - current;
            break;
          case '*':
            result = prev * current;
            break;
          case '/':
            if (current === 0) {
              this.expression = 'Error';
              this.updateDisplay();
              return;
            }
            result = prev / current;
            break;
          default:
            return;
        }

        this.expression = this.formatResult(result);
        this.previousValue = '';
        this.operation = null;
        this.updateDisplay();
      } catch (e) {
        this.expression = 'Error';
        this.updateDisplay();
      }
    }
  }

  formatResult(num) {
    if (!isFinite(num)) return 'Error';
    
    // Format with commas for readability
    if (Number.isInteger(num)) {
      return num.toLocaleString();
    } else {
      const rounded = parseFloat(num.toFixed(10));
      return rounded.toLocaleString();
    }
  }

  clear() {
    this.expression = '';
    this.previousValue = '';
    this.operation = null;
    this.updateDisplay();
  }

  delete() {
    this.expression = this.expression.slice(0, -1);
    this.updateDisplay();
  }

  toggleAngleMode() {
    this.angleMode = this.angleMode === 'deg' ? 'rad' : 'deg';
  }

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    if (this.isDarkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
    localStorage.setItem('calculatorTheme', this.isDarkMode ? 'dark' : 'light');
  }

  loadThemePreference() {
    const savedTheme = localStorage.getItem('calculatorTheme');
    if (savedTheme === 'dark') {
      this.isDarkMode = true;
      document.body.classList.add('dark-mode');
    }
  }

  handleKeyboard(e) {
    if (e.key >= '0' && e.key <= '9') {
      this.handleNumber(e.key);
    } else if (e.key === '.') {
      this.handleNumber('.');
    } else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
      this.handleOperator(e.key);
    } else if (e.key === 'Enter' || e.key === '=') {
      e.preventDefault();
      this.calculate();
    } else if (e.key === 'Backspace') {
      e.preventDefault();
      this.delete();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      this.clear();
    }
  }

  updateDisplay() {
    const expressionEl = document.getElementById('expression');
    const resultEl = document.getElementById('result');
    
    if (this.operation) {
      expressionEl.textContent = this.previousValue + this.operation + this.expression;
    } else {
      expressionEl.textContent = this.expression;
    }
    
    resultEl.textContent = '';
  }
}

// Initialize calculator when popup opens
document.addEventListener('DOMContentLoaded', () => {
  new Calculator();
});