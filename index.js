"use strict";
/*
 brain storming
 concept
 so when user click number, then input show the number.
 i need to separate input into
 - first number
 - math operator (+, -, x, /)
 - second number
 - equal operator

 - number modification operator (%, +/-)
 - operational operator like AC (clear), Del

 first and second number is number in format of string so i can stack it on the input
 like 2 + 2 then 22. these string number will parse later and
 converted into real number data type
 
 math operator is string. i cant directly canculate the math with these string (i cant use eval).
 instead we can call function that do math operation that represent those math operator

 number modification operator, i should test if i can directly
 convert -7 or 7% into number data type. if i cant do that i just need function to do that
 
 operational operator should call function to do what it supose to do. like AC should call
 function to clear all input. dell should delete 1 last input

 equal should do few things
 1. parse all input into real number, operator, or call function to do operation.
 2. save last value into variable, clear the screen and show the result on the scren
 because sometimes calculation result will be used into next canculation.

 maybe we can use object to save variable, function/method, and dom object
 * */
// create calculator object that contain
// 1. all dom element that is needed (buttonContainer, screen, equalbutton, clear, del)
// 2. variable
// 3. functions
// interface Calculator {
//   buttonContainer: HTMLDivElement,
//   screen: HTMLInputElement,
//   equalButton: HTMLButtonElement,
//   clearButton: HTMLButtonElement,
//   deleteButton: HTMLButtonElement,
//   negativeButton: HTMLButtonElement,
//   mathOperatorArray: string[],
//   operationalOperator: string[],
//   numberModificationOperator: string[],
//   screenText: string,
//   clear: Function,
// }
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
    numbers: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"],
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
        this.mathOperator = '';
        this.firstPeriod = false;
        this.secondPeriod = false;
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
                console.log(`firstNumber: ${this.firstNumber}`);
                console.log(`mathOperator: ${this.mathOperator}`);
                console.log(`secondNumber: ${this.secondNumber}`);
                let result = this.calculation();
                this.mathOperator = "";
                console.log(`result: ${result}`);
                this.firstNumber = result;
                this.secondNumber = 0;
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
            case inputType == 'number' && action == 'insert' && this.state == 0:
                this.isFirstStateHaveNumber = true;
                break;
            case inputType == 'number' && action == 'insert' && this.state == 1:
                this.isSecondStateHaveNumber = true;
                break;
        }
    },
    addScreenText(input) {
        if (this.checkInputTypes(input) &&
            this.checkInputTypes(input) !== "equal" &&
            this.checkInputTypes(input) !== "operationalOperator" &&
            this.checkInputTypes(input) !== "period") {
            if (!this.screen.value) {
                if (this.checkInputTypes(input) == "mathOperator" || input == "%")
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
                    this.screen.value = this.screen.value + input;
                }
            }
        }
        else if (this.checkInputTypes(input) == "equal") {
            this.updateValue(input, "insert");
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
    },
};
// try to show the input first
Calculator.buttonContainer.addEventListener("click", (event) => {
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
});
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
let nam = '-24+35%';
let ar = [];
Calculator.mathOperatorArray.forEach((x) => {
    let ev = nam.includes(x);
    if (ev)
        ar.push(x);
});
console.log(ar);
