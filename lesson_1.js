//The goal of this lesson is to get you a bit of code on your own.
//There should only be 1 or 2 new concepts.


//The next couple lines are us defining a function that we will call lesson1. 
//We then invoke (I will use invoke, execute or run interchangebly) the function on the following line.
//All future lessons will be in their own functions, but the invocation will be commented out so we don't drown the terminal.
//If text is running off the screen, hit alt+z to toggle word wrap
var lesson1 = ()=>{
    console.log("This is a message from lessong 1")
}
lesson1()
//Comment out the above line if you want to hide this first message.

var lesson2Arrays = ()=>{
    //We talked a bit about arrays before, but lets review. 
    var someArray = [1,2,3,4,5]
    //The above is how we declare an array an array that has 5 elements. We read an element from an array with bracket "[ ]" notation
    var value = someArray[2] //this is how we get the value out
    console.log(value) //This will print 3
    
    //primitive values such as: numbers, booleans, and strings are 'copy by value'
    //even though we read the value of someArray[2] into value, it's a copy. if We change what is stored in 'value', the array won't change. This isn't always true but we'll get into the nuance later. 

    //you can also use bracket notation to assign to values in an array. 

    someArray[2] = 10
    value = 15
    console.log("The values of someArray and value: " + someArray + " " + value)

    //note that both the contents of the array have changed and the value stored in 'value' has changed. 
}
//lesson2Arrays()
//Uncomment the above invocation to run it.

//Whenever you store an element in an array, you overwrite the old one.

var lesson3Loops = ()=>{
    //first, let's make a new array
    var anArray = ["the","dog","ran","home"]
    //now we'll use a 'for loop' to iterate over every element in the array.
    //You will see this line of code thousands of times in your career. only replacing 'anArray' with the name of the array you want to iterate over
    for(let i = 0; i < anArray.length; i++){
        console.log(anArray[i])
    }

    //The code inside the curly braces is referred to as the 'body' of the for loop. 
    //The array has 4 elements, so the body of the code will execute 4 times.

    //I would like you overwrite some values in the previous array to instead have it say "the kitten ran home"
    //This includes writing another for loop. Yes it's a bit repetititve and there are simpler ways, this is to get you used to writing them
    // MAKE CHANGES HERE
}
//lesson3Loops()

var lesson4Swaps = ()=>{
    //When you assign to an index of an array, you overwrite it.
    var arr = ["a", 2]
    arr[0] = arr[1]
    console.log(arr) // -> [2,2] but I'd rather have it be [2,"a"]
    //How would I swap the 2 values?
    //The answer is below, but you should try to solve this first on your own, you have the tools.
}
//lesson4Swaps()


var lesson4SwapsANSWER = ()=>{
    var arrToSwap = ["bar", "foo"]
    var temporaryVariable = arrToSwap[0]
    arrToSwap[0] = arrToSwap[1]
    arrToSwap[1] = temporaryVariable
    console.log(arrToSwap) // ["foo", "bar"]
}
//lesson4SwapsANSWER()

/* This creates a multi-line comment
    Remember, this is how we get a random element from an array
    var randomIndex = Math.floor(arr.length * Math.random())

    This will be useful int he assignment
*/

var shuffleAssignment = ()=>{
    var suits = "♠♥♣♦"
    var ranks = ["A", "K", "J", "10", "9", "8", "7", "6", "5", "4", "3", "2","1"]
    var deck = []
    for(let i = 0; i < suits.length; i++){
        for(let j = 0; j < ranks.length; j++){
            deck.push(ranks[j] + suits[i])
        }
    }
    //The above code will create all the cards in and push them into the deck. 
    //push is a method that will add the element to the end of the array.
    
    

    //Your goal is to shuffle the deck.
    //running this function will print it out, but if you want to know if you were succesfful run the test with `npm test` in powershell in this folder.
    console.log(deck)
    return deck
}
//shuffleAssignment()