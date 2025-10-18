let nextPlayer = 'X'; // takes a value of either 'X' or 'O' according to the game turns
let player = document.querySelector('label')
player.textContent = nextPlayer
//initalize the game by setting the value inside next-lbl to nextPlayer
//hint: you could use innerText for this 

//This call will create the buttons needed for the gameboard.
createGameBoard()

function createGameBoard()
{
    // Programatically add a button with square brackets enclosing an empty space to each cell in the gameboard
    let btns = document.querySelectorAll('td')
    for(let i=0;i<btns.length;i++){
    let button = document.createElement('button')
    button.textContent = "[ ]"
    button.once = false  
    btns[i].appendChild(button)
    }
    // Programatically add 'takeCell' as an event listener to all the buttons on the board
    for (let i=0; i<btns.length; i++)
    {
        btns[i].addEventListener('click',takeCell)
        /*
            Assign an event listener to each of the buttons in btns.
            The event to listen for should be 'click'. You will need to pass 
            the event to takeCell. Review the slides for the trick on how to ]
            pass a parameter.
        */
    }
}

// This function will be used to respond to a click event on any of the board buttons.
function takeCell(event)
{
    if (event.target.once == false){
    event.target.textContent = nextPlayer
    
    if (nextPlayer==='X'){
        nextPlayer = 'O'
    }
    else{
        nextPlayer = 'X'
    }
    player.textContent = nextPlayer
    }
    event.target.once = true

    /*
        When the button is clicked, the space inside its square brackets is replaced by the value in the nextPlayer before switching it
    */

    // Make sure the button is clickable only once (I didn't mention how to do that, look it up :) )

    // Check if the game is over
    if (isGameOver())
    {
      let gameover = document.querySelector('#game-over-lbl')
      gameover.textContent = "Game Over!"
      // let the label with the id 'game-over-lbl' display the words 'Game Over' inside <h1> element
    }

    // I'll leave declaring the winner for your intrinsic motivation, it's not required for this assignment 
}

function isGameOver()
{
    let btns = document.querySelectorAll('td')
    let spacesfilled = true
    for(let x=0;x<btns.length;x++){
        if(btns[x].firstElementChild.once==false){
            spacesfilled = false
        }
    }
    return spacesfilled
}

