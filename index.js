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
            delete() {
                let screenText = cal.dom.screen.value;
                let newInput = screenText.slice(-1);
                this.inputRules(newInput, "delete");
            },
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
                        }
                    default:
                        switch (true) {
                            case inputType == "mathOperator":
                                return this.mathOperatorRules(input, action);
                            case inputType == "number":
                                return this.numberRules(input, action);
                            case inputType == "specialInput":
                                return this.specialInputRules(input, action);
                        }
                }
            },
            mathOperatorRules(input, action = "-") {
                if (action == "-") {
                    return this.mathOperatorRulesInsert(input);
                }
                else {
                    return this.mathOperatorRulesDelete();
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
                console.log("mathOperator insert");
            },
            mathOperatorRulesDelete() {
                cal.method.action.SimpleDelete();
                cal.method.action.updateCondition("take", "state");
                cal.method.action.updateFromTheScreen();
                cal.method.action.status();
                console.log("mathOperator del");
            },
            actionOperatorRules(input) {
                switch (true) {
                    case input == "=":
                        cal.method.action.equal();
                        break;
                    case input == "AC":
                        cal.method.action.clear();
                        break;
                    case input == "Del":
                        cal.method.condition.delete();
                }
            },
            numberRules(input, action = "-") {
                if (action == "-") {
                    this.numberRulesInput(input);
                }
                else {
                    this.numberRulesDelete();
                }
            },
            numberRulesInput(input) {
                let varGroupState = cal.method.action.autoVariableNameRouting();
                let number;
                if (!cal.variable.state) {
                    number = cal.variable.firstNumberText;
                }
                else {
                    number = cal.variable.secondNumberText;
                }
                let zeroCondition = number.startsWith("0") || number.startsWith("-0");
                if (zeroCondition) {
                    if (number.startsWith("0.") || number.startsWith("-0.")) {
                        cal.method.action.addToScreen(input);
                        cal.method.action.updateCondition("add", varGroupState.hasNumber);
                        cal.method.action.updateFromTheScreen();
                        cal.method.action.status();
                        console.log("insert number");
                        return;
                    }
                    else {
                        console.log("else number");
                        return;
                    }
                }
                cal.method.action.addToScreen(input);
                cal.method.action.updateCondition("add", varGroupState.hasNumber);
                cal.method.action.updateFromTheScreen();
                // buat fungsi yang mendeteksi nilai aktual dari number pada screen;
                cal.method.action.status();
                console.log("numberInput");
            },
            numberRulesDelete() {
                cal.method.action.SimpleDelete();
                cal.method.action.updateFromTheScreen();
                cal.method.action.status();
                console.log("numberDel");
            },
            specialInputRules(input, action = "-") {
                switch (true) {
                    case input == "+/-":
                        this.negativePositiveRules();
                        break;
                    case input == "000":
                        this.tripleZeroRules(input);
                        break;
                    case input == ".":
                        this.periodRules(input, action);
                        break;
                    case input == "0":
                        this.zeroRules(input, action);
                        break;
                }
            },
            negativePositiveRules() {
                console.log("negativePositive");
                let number;
                let isNegative;
                let negativeVariable = cal.method.action.autoVariableNameRouting();
                if (!cal.variable.state) {
                    number = cal.variable.firstNumberText;
                    isNegative = cal.variable.isFirstStateNegative;
                    console.log("state 1");
                }
                else {
                    number = cal.variable.secondNumberText;
                    isNegative = cal.variable.isSecondStateNegative;
                    console.log("state 2");
                }
                let isPositive = !isNegative;
                if (isPositive) {
                    console.log("positive route");
                    if (number.length)
                        return;
                    cal.method.action.addToScreen("-");
                    cal.method.action.updateCondition("add", negativeVariable.negative);
                    cal.method.action.status();
                    cal.method.action.updateFromTheScreen();
                    cal.method.action.status();
                    console.log("add negative");
                    return;
                }
                else {
                    console.log("negative route");
                    if (number.length !== 1)
                        return;
                    cal.method.action.SimpleDelete();
                    cal.method.action.updateCondition("take", negativeVariable.negative);
                    cal.method.action.updateFromTheScreen();
                    cal.method.action.status();
                    console.log("del negative");
                    return;
                }
            },
            tripleZeroRules(input) {
                let periodVariable;
                let number;
                if (!cal.variable.state) {
                    number = cal.variable.firstNumberText;
                    periodVariable = cal.variable.isFirstStateHasPeriod;
                }
                else {
                    number = cal.variable.secondNumberText;
                    periodVariable = cal.variable.isSecondStateHasPeriod;
                }
                if (!number)
                    return;
                let zeroCondition = number.startsWith("0") || number.startsWith("-0");
                if (zeroCondition) {
                    if (number.startsWith("0.") || number.startsWith("-0.")) {
                        cal.method.action.addToScreen(input);
                        cal.method.action.updateFromTheScreen();
                        cal.method.action.status();
                        console.log("insert triplezero");
                        return;
                    }
                    else {
                        console.log("else triplezero");
                        return;
                    }
                }
                cal.method.action.addToScreen(input);
                cal.method.action.updateFromTheScreen();
                cal.method.action.status();
                console.log("insert triplezero");
            },
            periodRules(input, action = "-") {
                if (action == "-") {
                    return this.periodRulesInsert(input);
                }
                else {
                    return this.periodRulesDelete();
                }
            },
            zeroRules(input, action = "-") {
                if (action == "-") {
                    return this.zeroRulesInsert(input);
                }
                else {
                    return this.zeroRulesDelete();
                }
            },
            periodRulesInsert(input) {
                if (!cal.variable.state && cal.variable.isFirstStateHasPeriod)
                    return;
                if (cal.variable.state && cal.variable.isSecondStateHasPeriod)
                    return;
                let periodVariable = cal.method.action.autoVariableNameRouting();
                cal.method.action.addToScreen(input);
                cal.method.action.updateCondition("add", periodVariable.period);
                cal.method.action.updateFromTheScreen();
                cal.method.action.status();
                console.log("add period");
            },
            periodRulesDelete() {
                let periodVariable = cal.method.action.autoVariableNameRouting();
                cal.method.action.SimpleDelete();
                cal.method.action.updateCondition("take", periodVariable.period);
                cal.method.action.updateFromTheScreen();
                cal.method.action.status();
                console.log("delete period");
            },
            zeroRulesInsert(input) {
                let periodVariable;
                let number;
                if (!cal.variable.state) {
                    number = cal.variable.firstNumberText;
                    periodVariable = cal.variable.isFirstStateHasPeriod;
                }
                else {
                    number = cal.variable.secondNumberText;
                    periodVariable = cal.variable.isSecondStateHasPeriod;
                }
                let zeroCondition = number.startsWith("0") || number.startsWith("-0");
                if (zeroCondition) {
                    if (number.startsWith("0.") || number.startsWith("-0.")) {
                        cal.method.action.addToScreen(input);
                        cal.method.action.updateFromTheScreen();
                        cal.method.action.status();
                        console.log("insert zero");
                        return;
                    }
                    else {
                        console.log("else zero");
                        return;
                    }
                }
                cal.method.action.addToScreen(input);
                cal.method.action.updateFromTheScreen();
                cal.method.action.status();
                console.log("insert zero");
            },
            // jika number berawal dari 0 atau -0 maka block kecuali kalau setelah nol ada .
            zeroRulesDelete() {
                cal.method.action.SimpleDelete();
                cal.method.action.updateFromTheScreen();
                cal.method.action.status();
                console.log("delete zero");
            },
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
                        case condition == "isFirstStateNegative":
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
                        case condition == "isFirstStateNegative":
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
            calculate(saveToDivide) {
                switch (true) {
                    case cal.variable.mathOperator == "+":
                        return cal.variable.firstNumber + cal.variable.secondNumber;
                    case cal.variable.mathOperator == "-":
                        return cal.variable.firstNumber - cal.variable.secondNumber;
                    case cal.variable.mathOperator == "x":
                        return cal.variable.firstNumber * cal.variable.secondNumber;
                    case cal.variable.mathOperator == "÷":
                        if (saveToDivide) {
                            return cal.variable.firstNumber / cal.variable.secondNumber;
                        }
                        else {
                            return null;
                        }
                }
            },
            equal() {
                const saveToDivide = cal.variable.secondNumber !== 0;
                let result = this.calculate(saveToDivide);
                let resultType = typeof result;
                if (resultType == "number" && result !== null && result !== undefined) {
                    this.clear();
                    let roundResult = Math.round(result * 100) / 100;
                    cal.dom.screen.value = String(roundResult);
                    this.updateFromTheScreen();
                }
                else {
                    window.alert("Cant divide with zero!");
                }
                this.status();
                console.log("equal");
            },
            SimpleDelete() {
                let screenText = cal.dom.screen.value;
                let textLength = screenText.length;
                cal.dom.screen.value = screenText.slice(0, textLength - 1);
            },
            clear() {
                cal.dom.screen.value = "";
                cal.method.action.updateCondition("take", "state", "isFirstStateHasNumber", "isSecondStateHasNumber", "isFirstStateNegative", "isSecondStateNegative", "isFirstStateHasPeriod", "isSecondStateHasPeriod");
                cal.method.action.updateFromTheScreen();
                cal.method.action.status();
                console.log("clear");
                //        cal.variable.firstNumber = 0;
                //        cal.variable.firstNumberText = '';
                //        cal.variable.secondNumber=0;
                //        cal.variable.secondNumberText = '';
                //        cal.variable.mathOperator = '';
                //        this.updateCondition()
            },
            insert() { },
            updateFromTheScreen() {
                let screenText = cal.dom.screen.value;
                let mathOperator = cal.variable.mathOperator;
                if (!cal.variable.state) {
                    cal.variable.firstNumberText = screenText;
                    cal.variable.secondNumberText = "";
                    cal.variable.mathOperator = "";
                }
                else {
                    if (screenText.startsWith("-") && mathOperator == "-") {
                        let fullTextNoMinAtStart = screenText.slice(1);
                        let indexOfSecondMin = fullTextNoMinAtStart.indexOf("-");
                        console.log(`index min: ${indexOfSecondMin}`);
                        let parsingFirstNumber = screenText.slice(0, indexOfSecondMin + 1);
                        let parsingSecondNumber = screenText.slice(indexOfSecondMin + 2);
                        console.log(parsingFirstNumber, parsingSecondNumber);
                        let firstNumberText = parsingFirstNumber;
                        let secondNumberText = parsingSecondNumber;
                        cal.variable.firstNumberText = firstNumberText;
                        cal.variable.secondNumberText = secondNumberText;
                    }
                    else if (screenText.split("-").length > 2 && mathOperator == "-") {
                        let operatorIndex = screenText.indexOf("-");
                        let firstNumber = screenText.slice(0, operatorIndex);
                        let secondNumber = screenText.slice(operatorIndex + 1);
                        cal.variable.firstNumberText = firstNumber;
                        cal.variable.secondNumberText = secondNumber;
                        console.log("yeyyyyyyyyy");
                    }
                    else {
                        let splitText = screenText.split(mathOperator);
                        cal.variable.firstNumberText = splitText[0];
                        cal.variable.secondNumberText = splitText[1];
                    }
                }
                // update number variable
                cal.variable.firstNumber = Number(cal.variable.firstNumberText);
                cal.variable.secondNumber = Number(cal.variable.secondNumberText);
                // update period variable
                cal.variable.isFirstStateHasPeriod =
                    cal.variable.firstNumberText.includes(".");
                cal.variable.isSecondStateHasPeriod =
                    cal.variable.secondNumberText.includes(".");
                // update Negative variable
                if (cal.variable.firstNumberText.includes("-")) {
                    cal.method.action.updateCondition("add", "isFirstStateNegative");
                }
                else {
                    cal.method.action.updateCondition("take", "isFirstStateNegative");
                }
                if (cal.variable.secondNumberText.includes("-")) {
                    cal.method.action.updateCondition("add", "isSecondStateNegative");
                }
                else {
                    cal.method.action.updateCondition("take", "isSecondStateNegative");
                }
                // update has number variable
                if (!cal.variable.firstNumber) {
                    cal.method.action.updateCondition("take", "isFirstStateHasNumber");
                }
                if (!cal.variable.secondNumber) {
                    cal.method.action.updateCondition("take", "isSecondStateHasNumber");
                }
                if (cal.variable.firstNumber) {
                    cal.method.action.updateCondition("add", "isFirstStateHasNumber");
                }
                if (cal.variable.secondNumber) {
                    cal.method.action.updateCondition("add", "isSecondStateHasNumber");
                }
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
                console.log(`isSecondStateNegative: ${cal.variable.isSecondStateNegative}`);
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
