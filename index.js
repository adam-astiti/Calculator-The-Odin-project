"use strict";
const cal = {
    dom: {
        screen: document.getElementById("screen"),
        buttonContainer: document.getElementById("buttonContainer"),
    },
    variable: {
        mathOperator: "",
        state: 0,
        firstNumber: 0,
        secondNumber: 0,
        firstNumberText: "",
        secondNumberText: "",
        isFirstStateHasPeriod: false,
        isSecondStateHasPeriod: false,
        isFirstStateHasNumber: false,
        isSecondStateHasNumber: false,
        isFirstStateNegative: false,
        isSecondStateNegative: false,
        isMathOperatorApplied: false,
    },
    reference: {
        mathOperationArray: ["+", "-", "x", "÷"],
        numberArray: ["1", "2", "3", "4", "5", "6", "7", "8", "9"],
        actionOperationArray: ["=", "AC", "Del"],
        specialInput: ["000", "+/-", ".", "0"],
        variableBasedOnState: {
            stateOne: {
                number: "firstNumber",
                numberText: "firstNumberText",
                period: "isFirstStateHasPeriod",
                hasNumber: "isFirstStateHasNumber",
                negative: "isFirstStateNegative",
            },
            stateTwo: {
                number: "secondNumber",
                numberText: "secondNumberText",
                period: "isSecondStateHasPeriod",
                hasNumber: "isSecondStateHasNumber",
                negative: "isSecondStateNegative",
                mathOperator: "mathOperator",
            },
        },
    },
    method: {
        condition: {
            checkInputType(input) {
                switch (true) {
                    case cal.reference.mathOperationArray.includes(input):
                        return "mathOperator";
                    case cal.reference.actionOperationArray.includes(input):
                        return "actionOperator";
                    case cal.reference.numberArray.includes(input):
                        return "number";
                    case cal.reference.specialInput.includes(input):
                        return "specialInput";
                }
            },
            inputRules(input, action = "-") {
                let inputType = this.checkInputType(input);
                switch (true) {
                    case action == "-":
                        switch (true) {
                            case inputType == "actionOperator":
                                return this.actionOperatorRules(input);
                            case inputType == "specialInput":
                                return this.specialInputRules(input);
                        }
                    default:
                        switch (true) {
                            case inputType == "mathOperator":
                                return this.mathOperatorRules(input, action);
                            case inputType == "number":
                                return this.numberRules(input, action);
                        }
                }
            },
            mathOperatorRules(input, action) {
                if ((action = "insert")) {
                    return this.mathOperatorRulesInsert(input);
                }
                else {
                    return this.mathOperatorRulesDelete(input);
                }
            },
            mathOperatorRulesInsert(input) {
                let screenText = cal.dom.screen.value;
                if (!screenText)
                    return;
                if (cal.variable.state)
                    return;
                cal.method.action.addToScreen(input);
                cal.variable.mathOperator = input;
                cal.method.action.updateCondition("add", "state");
                cal.method.action.updateFromTheScreen();
                cal.method.action.status();
            },
            mathOperatorRulesDelete(input) { },
            actionOperatorRules(input) {
                switch (true) {
                    case input == "=":
                        cal.method.action.equal();
                        break;
                    case input == "AC":
                        cal.method.action.clear();
                        break;
                    case input == "Del":
                        cal.method.action.delete();
                }
            },
            numberRules(input, action) {
                if ((action = "insert")) {
                    this.numberRulesInput(input);
                }
                else {
                    this.numberRulesDelete(input);
                }
            },
            numberRulesInput(input) {
                let varGroupState = cal.method.action.autoVariableNameRouting();
                cal.method.action.addToScreen(input);
                cal.method.action.updateCondition("add", varGroupState.hasNumber);
                cal.method.action.updateFromTheScreen();
                // buat fungsi yang mendeteksi nilai aktual dari number pada screen;
                cal.method.action.status();
            },
            numberRulesDelete(input) { },
            specialInputRules(input) {
                switch (true) {
                    case input == "+/-":
                        this.negativePositiveRules();
                        break;
                    case input == "000":
                        this.tripleZeroRules();
                        break;
                    case input == ".":
                        this.periodRules();
                        break;
                    case input == "0":
                        this.zeroRules;
                        break;
                }
            },
            negativePositiveRules() { },
            tripleZeroRules() { },
            periodRules() { },
            zeroRules() { },
        },
        action: {
            updateCondition(action, ...variables) {
                function add(condition) {
                    switch (true) {
                        case condition == "state":
                            cal.variable.state = 1;
                            break;
                        case condition == "isFirstStateHasNumber":
                            cal.variable.isFirstStateHasNumber = true;
                            break;
                        case condition == "isSecondStateHasNumber":
                            cal.variable.isSecondStateHasNumber = true;
                            break;
                        case condition == "isFirstStateHasPeriod":
                            cal.variable.isFirstStateHasPeriod = true;
                            break;
                        case condition == "isSecondStateHasPeriod":
                            cal.variable.isSecondStateHasPeriod = true;
                            break;
                        case condition == "isFirstStateHasNegative":
                            cal.variable.isFirstStateNegative = true;
                            break;
                        case condition == "isSecondStateNegative":
                            cal.variable.isSecondStateNegative = true;
                            break;
                        case condition == "isMathOperatorApplied":
                            cal.variable.isMathOperatorApplied = true;
                    }
                }
                function take(condition) {
                    switch (true) {
                        case condition == "state":
                            cal.variable.state = 0;
                            break;
                        case condition == "isFirstStateHasNumber":
                            cal.variable.isFirstStateHasNumber = false;
                            break;
                        case condition == "isSecondStateHasNumber":
                            cal.variable.isSecondStateHasNumber = false;
                            break;
                        case condition == "isFirstStateHasPeriod":
                            cal.variable.isFirstStateHasPeriod = false;
                            break;
                        case condition == "isSecondStateHasPeriod":
                            cal.variable.isSecondStateHasPeriod = false;
                            break;
                        case condition == "isFirstStateHasNegative":
                            cal.variable.isFirstStateNegative = false;
                            break;
                        case condition == "isSecondStateNegative":
                            cal.variable.isSecondStateNegative = false;
                            break;
                        case condition == "isMathOperatorApplied":
                            cal.variable.isMathOperatorApplied = false;
                            break;
                    }
                }
                variables.forEach((variable) => {
                    switch (true) {
                        case action == "add":
                            add(variable);
                            break;
                        case action == "take":
                            take(variable);
                            break;
                    }
                });
            },
            calculate() {
                switch (true) {
                    case cal.variable.mathOperator == "+":
                        return cal.variable.firstNumber + cal.variable.secondNumber;
                    case cal.variable.mathOperator == "-":
                        return cal.variable.firstNumber - cal.variable.secondNumber;
                    case cal.variable.mathOperator == "x":
                        return cal.variable.firstNumber * cal.variable.secondNumber;
                    case cal.variable.mathOperator == "÷":
                        return cal.variable.firstNumber / cal.variable.secondNumber;
                }
            },
            equal() { },
            delete() { },
            clear() { },
            insert() { },
            updateFromTheScreen() {
                let screenText = cal.dom.screen.value;
                let mathOperator = cal.variable.mathOperator;
                if (!cal.variable.state) {
                    cal.variable.firstNumberText = screenText;
                }
                else {
                    if (screenText.startsWith("-") && mathOperator == "-") {
                        let fullTextNoMinAtStart = screenText.slice(1);
                        let indexOfSecondMin = fullTextNoMinAtStart.indexOf("-");
                        let firstNumberText = screenText.slice(0, indexOfSecondMin);
                        let secondNumberText = screenText.slice(indexOfSecondMin + 1);
                        cal.variable.firstNumberText = firstNumberText;
                        cal.variable.secondNumberText = secondNumberText;
                    }
                    // butuh ditambah dengan logika yang menangani - di awal
                    else {
                        let splitText = screenText.split(mathOperator);
                        cal.variable.firstNumberText = splitText[0];
                        cal.variable.secondNumberText = splitText[1];
                    }
                }
                cal.variable.firstNumber = Number(cal.variable.firstNumberText);
                cal.variable.secondNumber = Number(cal.variable.secondNumberText);
            },
            addToScreen(input) {
                cal.dom.screen.value += input;
            },
            autoVariableNameRouting() {
                if (!cal.variable.state) {
                    return cal.reference.variableBasedOnState.stateOne;
                }
                else {
                    return cal.reference.variableBasedOnState.stateTwo;
                }
            },
            status() {
                console.log(`state: ${cal.variable.state}`);
                console.log(`firstNumber: ${cal.variable.firstNumber}`);
                console.log(`secondNumber: ${cal.variable.secondNumber}`);
                console.log(`mathOperator: ${cal.variable.mathOperator}`);
                console.log(`firstNumberText: ${cal.variable.firstNumberText}`);
                console.log(`secondNumberText: ${cal.variable.secondNumberText}`);
                console.log(`isFirstStateHasNumber: ${cal.variable.isFirstStateHasNumber}`);
                console.log(`isSecondStateHasNumber: ${cal.variable.isSecondStateHasNumber}`);
                console.log(`isFirstStateHasPeriod: ${cal.variable.isFirstStateHasPeriod}`);
                console.log(`isSecondStateHasPeriod: ${cal.variable.isSecondStateHasPeriod}`);
                console.log(`isFirstStateNegative: ${cal.variable.isFirstStateNegative}`);
                console.log("------------------------------");
            },
        },
    },
};
cal.dom.screen.value = "";
cal.dom.buttonContainer.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element))
        return;
    const button = target.closest("button");
    if (!(button instanceof HTMLButtonElement))
        return;
    const input = button.value;
    cal.method.condition.inputRules(input);
});
