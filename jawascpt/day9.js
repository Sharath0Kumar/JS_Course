// javascript Execution Context 

// 1.Global Execution Context
// 2.Function Execution Context
// 3.Eval Execution Context 


// RUN the js File
// 1.Memory Creation Phase (Only Memory Allocation)
// 2.Execution Phase (All the Operations )

let val1 = 10
let val2 = 5
function addNum (num1,num2){
    let total = num1 + num2
    return total
}
let result1 = addNum (val1, val2)
let result2 = addNum (10,2)

// Step 1 : Global Execution (which is located by this)

// Step 2 : Memory Phase (memory creation)
// val1 is undefined      
// val2 is undefined
// addnum is defination
// result1 is undefined
// result2 is undefined

// Step 3 : Execution Phase
// val1 is 10
// val2 is 5
// addnum will create new execution context which contents new environment and execution thread
// now again step 2 and step 3 
// Memory Phase - val1 is undefined
// val2 is undefined
// total is undefined
// Execution Context  - num1 is 10
// num2 is 5
// total is 15

// total will return to the Global Execution Context
 
// After the work the new Execution Context will be deleted and go to Execution phase

// In Execution phase - result1 is 15
// result2 will create new execution context which contents new environment and execution thread
// now again step 2 and step 3 as above

//Call Stack   Last In First Out



