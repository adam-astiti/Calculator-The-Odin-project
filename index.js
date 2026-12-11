"use strict";
const Calculator = {
    buttonContainer: document.getElementById("buttonContainer"),
    screen: document.getElementById("screen"),
    equalButton: document.getElementById("equal"),
    clearButton: document.getElementById("clear"),
    deleteButton: document.getElementById("delete"),
    negativeButton: document.getElementById("negative"),
    firstNumber: 0,
    secondNumber: 0,
    mathOperator: "",
    state: 0,
    firstPeriod: false,
    secondPeriod: false,
    isFirstStateHaveNumber: false,
    isSecondStateHaveNumber: false,
    numbers: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "000"],
    mathOperatorArray: ["+", "-", "x", "÷"],
    operationalOperator: ["AC", "Del"],
    numberModificationOperator: ["%", "+/-"],
    //calculation
    calculation: function () {
        switch (true) {
            case this.mathOperator == "+":
                return this.firstNumber + this.secondNumber;
            case this.mathOperator == "-":
                return this.firstNumber - this.secondNumber;
            case this.mathOperator == "x":
                return this.firstNumber * this.secondNumber;
            case this.mathOperator == "÷":
                if (!this.secondNumber) {
                    return -999999999.9;
                }
                return this.firstNumber / this.secondNumber;
        }
    },
    checkInputTypes(input) {
        switch (true) {
            case this.numbers.includes(input):
                return "number";
            case this.mathOperatorArray.includes(input):
                return "mathOperator";
            case this.operationalOperator.includes(input):
                return "operationalOperator";
            case input == "=":
                return "equal";
            case input == ".":
                return "period";
            default:
                null;
        }
    },
    clear() {
        this.screen.value = "";
        this.firstNumber = 0;
        this.secondNumber = 0;
        this.state = 0;
        this.mathOperator = "";
        this.firstPeriod = false;
        this.secondPeriod = false;
        this.isFirstStateHaveNumber = false;
        this.isSecondStateHaveNumber = false;
        this.status();
    },
    delete() {
        let textLength = this.screen.value.length;
        this.updateValue(this.screen.value.slice(-1), "delete");
        this.screen.value = this.screen.value.slice(0, textLength - 1);
        this.status();
    },
    status() {
        console.log(`state: ${this.state}`);
        console.log(`firstPeriod: ${this.firstPeriod}`);
        console.log(`secondPeriod: ${this.secondPeriod}`);
        console.log(`firstNumber: ${this.firstNumber}`);
        console.log(`secondNumber: ${this.secondNumber}`);
        console.log(`isFirstStateHaveNumber: ${this.isFirstStateHaveNumber}`);
        console.log(`isSecondStateHaveNumber: ${this.isSecondStateHaveNumber}`);
    },
    checkForNumber() {
        let parsing;
        if (this.state) {
            parsing = screen.value.split(this.mathOperator);
            parsing.forEach((x) => {
                console.log(`ppppp: ${x}`);
            });
        }
    },
    updateValue(input, action) {
        let inputType = this.checkInputTypes(input);
        switch (true) {
            case inputType == "mathOperator" && action == "insert":
                this.firstNumber = Number(this.screen.value);
                this.mathOperator = input;
                console.log(`firstNumber: ${this.firstNumber}`);
                console.log(`mathOperator: ${this.mathOperator}`);
                break;
            case inputType == "mathOperator" && action == "delete":
                this.mathOperator = "";
                this.state = this.state - 1;
                console.log(`firstNumber: ${this.firstNumber}`);
                console.log(`mathOperator: ${this.mathOperator}`);
                break;
            case inputType == "equal" && action == "insert":
                this.state = 0;
                let mathOperatorIndex = this.screen.value.indexOf(this.mathOperator);
                let secondNumberText = this.screen.value.slice(mathOperatorIndex + 1);
                this.secondNumber = Number(secondNumberText);
                let result = this.calculation();
                console.log(`firstNumber: ${this.firstNumber}`);
                console.log(`mathOperator: ${this.mathOperator}`);
                console.log(`secondNumber: ${this.secondNumber}`);
                this.mathOperator = "";
                console.log(`result: ${result}`);
                this.firstNumber = result;
                this.secondNumber = 0;
                this.isSecondStateHaveNumber = false;
                break;
            case inputType == "period" && action == "insert" && this.state == 0:
                if (!this.firstPeriod) {
                    this.firstPeriod = true;
                }
                else if (this.firstPeriod)
                    return;
                break;
            case inputType == "period" && action == "insert" && this.state == 1:
                if (!this.secondPeriod) {
                    this.secondPeriod = true;
                }
                else if (this.secondPeriod)
                    return;
                break;
            case inputType == "period" && action == "delete" && this.state == 0:
                if (this.firstPeriod) {
                    this.firstPeriod = false;
                }
                else if (!this.firstPeriod)
                    return;
                break;
            case inputType == "period" && action == "delete" && this.state == 1:
                if (this.secondPeriod) {
                    this.secondPeriod = false;
                }
                else if (!this.secondPeriod) {
                    return;
                }
            case inputType == "number" && action == "insert" && this.state == 0:
                this.isFirstStateHaveNumber = true;
                break;
            case inputType == "number" && action == "insert" && this.state == 1:
                this.isSecondStateHaveNumber = true;
                break;
        }
    },
    // lebih baik mengecek kondisi penolakan paling umum terlebih dahulu
    addTextOnScreen(input) {
        switch () {
        }
        addScreenText(input, string);
        {
            if (this.checkInputTypes(input) &&
                this.checkInputTypes(input) !== "equal" &&
                this.checkInputTypes(input) !== "operationalOperator" &&
                this.checkInputTypes(input) !== "period") {
                if (!this.screen.value) {
                    if (this.checkInputTypes(input) == "mathOperator")
                        return;
                    if (input == "000" && !this.state && !this.isFirstStateHaveNumber)
                        return;
                    this.screen.value = this.screen.value + input;
                }
                else {
                    if (this.checkInputTypes(input) == "mathOperator") {
                        if (this.state) {
                            console.log("cannot add another math operation");
                            console.log(`state: ${this.state}`);
                        }
                        else {
                            this.state = this.state + 1;
                            this.updateValue(input, "insert");
                            this.screen.value = this.screen.value + input;
                        }
                    }
                    else if (this.checkInputTypes(input) == "number") {
                        if (input == "000" && this.state && !this.isSecondStateHaveNumber)
                            return;
                        this.screen.value = this.screen.value + input;
                        this.updateValue(input, "insert");
                        console.log("number");
                    }
                }
            }
            else if (this.checkInputTypes(input) == "equal") {
                this.updateValue(input, "insert");
                if ((this.firstNumber = -999999999.9)) {
                    this.screen.value = "error";
                    return;
                }
                this.screen.value = this.firstNumber.toFixed(2);
                this.secondPeriod = false;
                if (this.screen.value.indexOf(".") !== 0) {
                    this.firstPeriod = true;
                }
            }
            else if (this.checkInputTypes(input) == "period") {
                if (this.state == 0 && !this.firstPeriod) {
                    this.screen.value = this.screen.value + input;
                    this.updateValue(input, "insert");
                }
                else if (this.state == 1 && !this.secondPeriod) {
                    this.screen.value = this.screen.value + input;
                    this.updateValue(input, "insert");
                }
            }
            this.status();
        }
    },
    // try to show the input first
    Calculator, : .buttonContainer.addEventListener("click", (event) => {
        let input = event.target.value;
        if (Calculator.operationalOperator.includes(input)) {
            if (input == "AC") {
                Calculator.clear();
            }
            else if (input == "Del") {
                Calculator.delete();
            }
        }
        else
            Calculator.addScreenText(input);
    }),
};
Calculator.screen.value = "";
/*
 udah berhasil nampilin. terus gimana aku memastikan bahwa operator tidak diletakkan di awal?

 logic.
 number pertama didefinisikan sebagai number
 persen operator hanya bisa dipanggil sekali setelah number pertama dan setelah number kedua(bukan diantara number).
 . operator dapat dipanggil diantara number atau sebelum number
 - operator hanya dapat dipanggil sebelum number pertama dan number kedua
 number pertama didefinisikan setelah operator di input. namun ketika math operator di delete maka number pertama di definisikan ulang
 number kedua didefinisikan setelah equal di tekan
 math operator hanya dapat dipanggil sekali tapi dapat dipanggil lagi kalau operator ini terhapus
 
 harus ada variable yang menampung


 * */
/*
 perlu membuat state yang menentukan posisinya ada di mana.
 state pertama (input firstValue)
 state kedua (inpur secondValue)
 
 * */
/*
 1. logika titik, jika state = 0 maka input period akan menambah first period jika
 state = 1  maka input period akan menambah secondPeriod.
 2. jika state = 0 maka tiap input period akan mengecek firstPeriod. firstPeriod
 jika firstPeriod = 1 maka input di tolak. begitu pula secondPeriod
 3. menghapus period akan mengurangi first atau secondPeriod
 * */
/*
 logika %
 1. % harus berada di akhir angka
 - % tidak boleh didepan angka. perlu memasukkan logic ini pada inputvalue
 2. setelah % tidak boleh ngetik angka lagi pada satu stage yang sama
 - perlu membuat variable yang menandai tiap % di input pada tiap stage
 - delete % harus mengubah variable penanda % ke kondisi default 0;
 - membuat padatan input pada number jika ada % maka tidak boleh mengetik sebelum berpindah stage
 3. butuh logika untuk memparsing angka untuk memisahkan dari %
 - deteksi adanya % dalam angka dengan membaca variable penanda
 - memanggil fungsi yang memisahkan % dari angka dan
 - membagi angka dengan 100
 - baru masukkan ke variable firstvalue atau second value
 * */
/*
 logika +/-
 bagaimana memisahkan - sebagai operator dan - sebagai nilai negatif
 - harusnya bisa dari input karena value dari tombol - dan +/- berbeda
 memperlakukan - sebagai operator spesial
 jika screen value dimulai dari - maka operator harusnya
 dideteksi dari index operator setelah - pertama
 - didepan angka harus bertindak sebagai pengali angka dengan -1
 - tidak perlu diparsing karena langsung dideteksi sebagai bagian dari angka
 tapi bagaimana cara agar = tidak memproses nilai yang berisi - saja?
 +/- harus berperilaku memberi - di awal angka namun
 jika value sebelumnya adalah - maka harus menghapus -;
 * */
//kita perlu memperjelas logikanya sehingga bisa di baca dengan mudah
//1. memisahkan antara kondisi dan aksi
//2. aksi yang rumit perlu dibuatkan fungsi sendiri
//3. pemisahan aksi (update data, input data, verifikasi data, clear data and clear screen, delete)
//4. pemisahan antara kondisi yang umum dan kondisi spesifik
//5. melakukan organisasi dalam object (dom, variable, function)
//
const cal = {
    dom: {
        screen: document.getElementById('screen'),
        buttonContainer: document.getElementById("buttonContainer"),
    },
    variable: {
        mathOperator: '',
        state: 0,
        firstNumber: 0,
        secondNumber: 0,
        isFirstStateHasPeriod: false,
        isSecondStateHasPeriod: false,
        isFirstStateHasNumber: false,
        isSecondStateHasNumber: false,
        isFirstStateNegative: false,
        isSecondStateNegative: false,
        isMathOperatorApplied: false,
    },
    reference: {
        mathOperationArray: ['+', '-', 'x', '÷'],
        numberArray: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
        actionOperationArray: ['=', 'AC', 'Del'],
        specialInput: ['000', '+/-'],
    },
    method: {
        condition: {
            checkInputType(input) {
                switch (true) {
                    case cal.reference.mathOperationArray.includes(input):
                        return 'mathOperator';
                    case cal.reference.actionOperationArray.includes(input):
                        return 'actionOperator';
                    case cal.reference.numberArray.includes(input):
                        return 'number';
                    case cal.reference.specialInput.includes(input):
                        return 'specialInput';
                }
            },
            inputRules(input, action = '-') {
                let inputType = this.checkInputType(input);
                switch (true) {
                    case action == '-':
                        switch (true) {
                            case inputType == 'actionOperator':
                                return this.actionOperatorRules(input);
                            case inputType == 'specialInput':
                                return this.specialInputRules(input);
                        }
                    default:
                        switch (true) {
                            case inputType == 'mathOperator':
                                return this.mathOperatorRules(input, action);
                            case inputType == 'number':
                                return this.numberRules(input, action);
                        }
                }
            },
            mathOperatorRules(input, action) {
                if (action = 'insert') {
                    return this.mathOperatorRulesInsert(input);
                }
                else {
                    return this.mathOperatorRulesDelete(input);
                }
            },
            mathOperatorRulesInsert(input) { },
            mathOperatorRulesDelete(input) { },
            actionOperatorRules(input) {
                switch (true) {
                    case input == '=':
                        cal.method.action.equal();
                        break;
                    case input == 'AC':
                        cal.method.action.clear();
                        break;
                    case input == 'Del':
                        cal.method.action.delete();
                }
            },
            numberRules(input, action) {
                if (action = 'insert') {
                    this.numberRulesInput(input);
                }
                else {
                    this.numberRulesDelete(input);
                }
            },
            numberRulesInput(input) {
                cal.method.action.addToScreen(input);
            },
            numberRulesDelete(input) { },
            specialInputRules(input) {
                switch (true) {
                    case input == '+/-':
                        this.negativePositiveRules();
                        break;
                    case input == '000':
                        this.tripleZeroRules();
                        break;
                }
            },
            negativePositiveRules() { },
            tripleZeroRules() { },
            updateCondition(action, ...variables) {
                function add(condition) {
                    switch (true) {
                        case condition == 'state':
                            cal.variable.state = 1;
                            break;
                        case condition == 'isFirstStateHasNumber':
                            cal.variable.isFirstStateHasNumber = true;
                            break;
                        case condition == 'isSecondStateHasNumber':
                            cal.variable.isSecondStateHasNumber = true;
                            break;
                        case condition == 'isFirstStateHasPeriod':
                            cal.variable.isFirstStateHasPeriod = true;
                            break;
                        case condition == 'isSecondStateHasPeriod':
                            cal.variable.isSecondStateHasPeriod = true;
                            break;
                        case condition == 'isFirstStateHasNegative':
                            cal.variable.isFirstStateNegative = true;
                            break;
                        case condition == 'isSecondStateNegative':
                            cal.variable.isSecondStateNegative = true;
                            break;
                        case condition == 'isMathOperatorApplied':
                            cal.variable.isMathOperatorApplied = true;
                    }
                }
                function take(condition) {
                    switch (true) {
                        case condition == 'state':
                            cal.variable.state = 0;
                            break;
                        case condition == 'isFirstStateHasNumber':
                            cal.variable.isFirstStateHasNumber = false;
                            break;
                        case condition == 'isSecondStateHasNumber':
                            cal.variable.isSecondStateHasNumber = false;
                            break;
                        case condition == 'isFirstStateHasPeriod':
                            cal.variable.isFirstStateHasPeriod = false;
                            break;
                        case condition == 'isSecondStateHasPeriod':
                            cal.variable.isSecondStateHasPeriod = false;
                            break;
                        case condition == 'isFirstStateHasNegative':
                            cal.variable.isFirstStateNegative = false;
                            break;
                        case condition == 'isSecondStateNegative':
                            cal.variable.isSecondStateNegative = false;
                            break;
                        case condition == 'isMathOperatorApplied':
                            cal.variable.isMathOperatorApplied = false;
                            break;
                    }
                }
                variables.forEach((variable) => {
                    switch (true) {
                        case action == 'add':
                            add(variable);
                            break;
                        case action == 'take':
                            take(variable);
                            break;
                    }
                });
            },
        },
        action: {
            calculate() {
                switch (true) {
                    case cal.variable.mathOperator == '+':
                        return cal.variable.firstNumber + cal.variable.secondNumber;
                    case cal.variable.mathOperator == '-':
                        return cal.variable.firstNumber - cal.variable.secondNumber;
                    case cal.variable.mathOperator == 'x':
                        return cal.variable.firstNumber * cal.variable.secondNumber;
                    case cal.variable.mathOperator == '÷':
                        return cal.variable.firstNumber / cal.variable.secondNumber;
                }
            },
            equal() { },
            delete() { },
            clear() { },
            insert() { },
            getFromScreen(variable) {
                switch (true) {
                    case variable == 'firstNumber':
                        return this.firstFromScreen();
                    case variable == 'secondNumber':
                        return this.secondFromScreen();
                    case variable == 'mathOperator':
                        return this.mathOperatorFromScreen();
                    case variable == 'negative':
                        return this.negativeFromScreen();
                }
            },
            firstFromScreen() { },
            secondFromScreen() { },
            mathOperatorFromScreen() { },
            negativeFromScreen() { },
            addToScreen(input) {
                cal.dom.screen.value += input;
            },
            status() {
                console.log(`state: ${cal.variable.state}`);
                console.log(`firstNumber: ${cal.variable.firstNumber}`);
                console.log(`secondNumber: ${cal.variable.secondNumber}`);
                console.log(`mathOperator: ${cal.variable.mathOperator}`);
                console.log(`isFirstStateHasNumber: ${cal.variable.isFirstStateHasNumber}`);
                console.log(`isSecondStateHasNumber: ${cal.variable.isSecondStateHasNumber}`);
                console.log(`isFirstStateHasPeriod: ${cal.variable.isFirstStateHasPeriod}`);
                console.log(`isSecondStateHasPeriod: ${cal.variable.isSecondStateHasPeriod}`);
                console.log(`isFirstStateNegative: ${cal.variable.isFirstStateNegative}`);
                console.log("------------------------------");
            },
        },
    }
};
