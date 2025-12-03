class Calculator {
  constructor() {
    this.display = document.getElementById('display');
    this.currentValue = '0';
    this.previousValue = '';
    this.operation = null;
    this.shouldResetDisplay = false;

    this.initEventListeners();
    this.loadTheme();
  }

  initEventListeners() {
    // Number buttons
    document.querySelectorAll('.num-btn').forEach(btn => {
      btn.addEventListener('click', (e) => this.handleNumber(e.target.dataset.value));
    });

    // Operator buttons
    document.querySelectorAll('.operator-btn').forEach(btn => {
      btn.addEventListener('click', (e) => this.handleOperator(e.target.dataset.operator));
    });

    // Equals button
    document.getElementById('equals').addEventListener('click', () => this.calculate());

    // Delete button
    document.getElementById('del').addEventListener('click', () => this.deleteLast());

    // Reset button
    document.getElementById('reset').addEventListener('click', () => this.reset());

    // Theme switcher
    document.querySelectorAll('input[name="theme"]').forEach(input => {
      input.addEventListener('change', (e) => this.setTheme(e.target.value));
    });

    // Keyboard support
    document.addEventListener('keydown', (e) => this.handleKeyboard(e));
  }

  handleNumber(value) {
    if (value === '.' && this.currentValue.includes('.')) return;

    if (this.shouldResetDisplay) {
      this.currentValue = value;
      this.shouldResetDisplay = false;
    } else {
      this.currentValue = this.currentValue === '0' ? value : this.currentValue + value;
    }

    this.updateDisplay();
  }

  handleOperator(op) {
    if (this.operation && !this.shouldResetDisplay) {
      this.calculate();
    }

    this.previousValue = this.currentValue;
    this.operation = op;
    this.shouldResetDisplay = true;
  }

  calculate() {
    if (!this.operation || this.shouldResetDisplay) return;

    let result;
    const prev = parseFloat(this.previousValue);
    const current = parseFloat(this.currentValue);

    switch (this.operation) {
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
        result = current === 0 ? 'Error' : prev / current;
        break;
      default:
        return;
    }

    this.currentValue = result.toString();
    this.operation = null;
    this.shouldResetDisplay = true;
    this.updateDisplay();
  }

  deleteLast() {
    if (this.shouldResetDisplay) return;
    this.currentValue = this.currentValue.slice(0, -1) || '0';
    this.updateDisplay();
  }

  reset() {
    this.currentValue = '0';
    this.previousValue = '';
    this.operation = null;
    this.shouldResetDisplay = false;
    this.updateDisplay();
  }

  updateDisplay() {
    this.display.value = this.currentValue;
  }

  handleKeyboard(e) {
    if (e.key >= '0' && e.key <= '9') this.handleNumber(e.key);
    if (e.key === '.') this.handleNumber('.');
    if (e.key === '+' || e.key === '-') this.handleOperator(e.key);
    if (e.key === '*') this.handleOperator('*');
    if (e.key === '/') {
      e.preventDefault();
      this.handleOperator('/');
    }
    if (e.key === 'Enter' || e.key === '=') {
      e.preventDefault();
      this.calculate();
    }
    if (e.key === 'Backspace') {
      e.preventDefault();
      this.deleteLast();
    }
  }

  setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('calculator-theme', theme);
  }

  loadTheme() {
    const savedTheme = localStorage.getItem('calculator-theme') || '1';
    document.documentElement.setAttribute('data-theme', savedTheme);
    document.getElementById(`theme${savedTheme}`).checked = true;
  }
}

// Initialize calculator when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new Calculator();
});