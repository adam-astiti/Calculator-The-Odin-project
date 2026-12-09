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

const Calculator = {
  buttonContainer: document.getElementById('#buttonContainer'),
  screen: document.getElementById('screen'),
  equalButton: document.getElementById('equal'),
  clearButton: document.getElementById('clear'),
  deleteButton: document.getElementById('delete'),
  negativeButton: document.getElementById('negative'),
  mathOperatorArray: ['+', '-', 'x', '÷'],
  operationalOperator: ['AC', 'Del'],
  numberModificationOperator: ['%', '+/-'],
  screenText: screen.value;
  clear: function(){this.screenText = ''},
  addScreenText: function(input: string){this.screenText = this.screenText + input},
}
