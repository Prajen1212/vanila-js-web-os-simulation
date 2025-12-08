export default class calculator {
    constructor() {
        this.name = 'Calculator';
        this.history = [];
        this.recentResult;
    }
    content() {
        let container = document.createElement('div');
        container.setAttribute('id', 'calculatorBody');



        let history = document.createElement('div');
        history.setAttribute('id', 'calculatorHistory');
        container.appendChild(history);

        let message = document.createElement('div');
        message.setAttribute('id', 'calculatorMessage');
        container.appendChild(message);


        let form = document.createElement('form');
        container.appendChild(form);
        let input = document.createElement('input');
        input.setAttribute('id', 'calculatorInput');
        form.appendChild(input);
        let button = document.createElement('button');
        button.innerHTML = "Calculate"
        button.setAttribute('type', 'submit');
        form.appendChild(button);

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            e.stopPropagation();
            console.log('calculate ' + input.value);
            let result;
            try {
                result = eval(input.value)
                this.history.push(input.value);
                console.log("history attay");
                console.log(this.history);
                this.recentResult = result;

                this.rebuild();
            } catch (error) {
                this.rebuild("Invalid Expression");
            }

            // this.addNote(textarea.value);
        })
        return container;

    } historyEvent

    rebuild(message) {
        let container = document.getElementById('calculatorHistory');
        container.innerHTML = '';
        this.history.forEach((element, index) => {
            let historyEvent = document.createElement("div");
            historyEvent.setAttribute('id', "historyEvent_" + index);
            let exp = document.createElement('p');
            exp.innerHTML = element;

            historyEvent.appendChild(exp);
            container.appendChild(historyEvent);
        });
        if (message != undefined) {
            document.getElementById('calculatorMessage').innerHTML = message;
        } else {
            document.getElementById('calculatorMessage').innerHTML = '';
            let resultContainer = document.createElement('div');
            resultContainer.setAttribute('id', 'calculatorResult');
            resultContainer.innerHTML = "Result/Answer " + this.recentResult;
            container.appendChild(resultContainer);
        }


    }
}