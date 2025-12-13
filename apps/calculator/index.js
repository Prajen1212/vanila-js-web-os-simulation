export default class calculator {
    constructor() {
                this.currentValue = '0';
                this.previousValue = null;
                this.operator = null;
                this.shouldResetDisplay = false;
                this.content();
            }
            content() {
                // Create main calculator container
                const calculator = document.createElement('div');
                calculator.className = 'calculator';

                // Create display
                this.display = document.createElement('div');
                this.display.className = 'display';
                this.display.textContent = '0';
                calculator.appendChild(this.display);

                // Create buttons container
                const buttonsContainer = document.createElement('div');
                buttonsContainer.className = 'buttons';

                // Button configuration
                const buttons = [
                    { text: 'AC', class: 'function', action: 'clear' },
                    { text: '+/-', class: 'function', action: 'toggle-sign' },
                    { text: '%', class: 'function', action: 'percentage' },
                    { text: '÷', class: 'operator', operator: '/' },
                    
                    { text: '7', class: 'number', number: '7' },
                    { text: '8', class: 'number', number: '8' },
                    { text: '9', class: 'number', number: '9' },
                    { text: '×', class: 'operator', operator: '*' },
                    
                    { text: '4', class: 'number', number: '4' },
                    { text: '5', class: 'number', number: '5' },
                    { text: '6', class: 'number', number: '6' },
                    { text: '−', class: 'operator', operator: '-' },
                    
                    { text: '1', class: 'number', number: '1' },
                    { text: '2', class: 'number', number: '2' },
                    { text: '3', class: 'number', number: '3' },
                    { text: '+', class: 'operator', operator: '+' },
                    
                    { text: '0', class: 'number zero', number: '0' },
                    { text: '.', class: 'number', number: '.' },
                    { text: '=', class: 'operator', action: 'equals' }
                ];

                // Create all buttons
                buttons.forEach(btnConfig => {
                    const button = document.createElement('button');
                    button.className = btnConfig.class;
                    button.textContent = btnConfig.text;

                    if (btnConfig.number !== undefined) {
                        button.addEventListener('click', () => this.appendNumber(btnConfig.number));
                    } else if (btnConfig.operator) {
                        button.dataset.operator = btnConfig.operator;
                        button.addEventListener('click', () => this.setOperator(btnConfig.operator));
                    } else if (btnConfig.action) {
                        button.addEventListener('click', () => this.handleAction(btnConfig.action));
                    }

                    buttonsContainer.appendChild(button);
                });

                calculator.appendChild(buttonsContainer);
               return calculator;
            }

            handleAction(action) {
                switch(action) {
                    case 'clear':
                        this.clear();
                        break;
                    case 'toggle-sign':
                        this.toggleSign();
                        break;
                    case 'percentage':
                        this.percentage();
                        break;
                    case 'equals':
                        this.calculate();
                        break;
                }
            }

            appendNumber(num) {
                if (this.shouldResetDisplay) {
                    this.currentValue = num === '.' ? '0.' : num;
                    this.shouldResetDisplay = false;
                } else {
                    if (num === '.' && this.currentValue.includes('.')) return;
                    this.currentValue = this.currentValue === '0' && num !== '.' 
                        ? num 
                        : this.currentValue + num;
                }
                this.updateDisplay();
                this.clearActiveOperator();
            }

            setOperator(op) {
                if (this.operator !== null && !this.shouldResetDisplay) {
                    this.calculate();
                }
                this.previousValue = this.currentValue;
                this.operator = op;
                this.shouldResetDisplay = true;
                
                this.clearActiveOperator();
                document.querySelectorAll('.operator').forEach(btn => {
                    if (btn.dataset.operator === op) {
                        btn.classList.add('active');
                    }
                });
            }

            calculate() {
                if (this.operator === null || this.previousValue === null) return;
                
                const prev = parseFloat(this.previousValue);
                const current = parseFloat(this.currentValue);
                let result;

                switch(this.operator) {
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
                        result = prev / current;
                        break;
                    default:
                        return;
                }

                this.currentValue = result.toString();
                this.operator = null;
                this.previousValue = null;
                this.shouldResetDisplay = true;
                this.updateDisplay();
                this.clearActiveOperator();
            }

            clear() {
                this.currentValue = '0';
                this.previousValue = null;
                this.operator = null;
                this.shouldResetDisplay = false;
                this.updateDisplay();
                this.clearActiveOperator();
            }

            toggleSign() {
                this.currentValue = (parseFloat(this.currentValue) * -1).toString();
                this.updateDisplay();
            }

            percentage() {
                this.currentValue = (parseFloat(this.currentValue) / 100).toString();
                this.updateDisplay();
            }

            clearActiveOperator() {
                document.querySelectorAll('.operator').forEach(btn => {
                    btn.classList.remove('active');
                });
            }

            updateDisplay() {
                const num = parseFloat(this.currentValue);
                if (this.currentValue.includes('.') && this.currentValue.split('.')[1].length > 0) {
                    this.display.textContent = this.currentValue;
                } else {
                    this.display.textContent = num.toLocaleString('en-US', {
                        maximumFractionDigits: 9
                    });
                }
            }
        }