const allCards = {
    "india-deck": [
        { 
            name: "Chai-Paani", 
            effect: "Pick an opponent and pick a resource. Whenever they spend that resource, it comes to you instead of going to the Public Reserve. If another such card is played, this one will get discarded."
        },
        { 
            name: "Jumla", 
            effect: "This is an extra Ideology Card of your choice. Opponents can take this card by paying you as many resources as the Ideologue level this card is on. At the end of your turn, you may place this card under a different Ideologue. Moving this card around at the end of the turn is strictly optional."
        },
        { 
            name: "Block", 
            effect: "Play this immediately out of turn when an opponent plays a Conspiracy Card to negate its effect. or Discard an open Conspiracy Card or Headline Card. A block cannot be reversed or deflected. You may block a conspiracy card attempting to steal this card by using the block card. Actions not directed at you may also be blocked. A block may also be used to cleanse an already active conspiracy or headline card."
        },
        { 
            name: "Reverse", 
            effect: "When a player uses a Conspiracy Card on you, you may play this card immediately to reverse its effect back to them. Reverse can be blocked or deflected."
        },
        { 
            name: "Maha Alliance", 
            effect: "You may use all your Level 3 Ideologue Powers twice this turn. Level 3 Showman powers do not give you +2 voters per card. Only powers unlocked before this card is played may be reused."
        },
        { 
            name: "Wheeler Dealer Stealer", 
            effect: "Steal a random Conspiracy Card from an opponent."
        },
        { 
            name: "Char Dham", 
            effect: "Get 1 voter for every following action that you complete. Take them in any order, in the same turn. 1. Reach your maximum resource limit. 2. Trade 2 resources with an opponent. 3. Use 2 Ideologue Powers. 4. Break a majority. You may reveal this card at any time in your turn. You do not need to announce this card before taking the actions."
        },
        { 
            name: "Not Indian Enough", 
            effect: "Pick up to 2 opponents. They will get 1 less voter on the next 2 Voter Cards that they influence. This applies to 2 separate voter cards for 2 different players."
        },
        { 
            name: "Nayi Soch", 
            effect: "The next 3 voters you Gerrymander will die. This also applies to your own voters you gerrymander. If a voter gerrymandered into a volatile area is killed this way, a headline does not trigger."
        },
        { 
            name: "Cost of Coal", 
            effect: "Pay 2 resources to move up to 4 non-majority voters anywhere on the board. These voters can be your own."
        },
        { 
            name: "The Hawala Network", 
            effect: "For the rest of the game, you can trade any 2 resources of the same type with the Public Reserve for any 1 other resource. You may make multiple trades in the same turn. A different combination of resources can be used in each trade."
        },
        { 
            name: "Vikas Model", 
            effect: "Get any 4 resources of your choice. or Collect and use 3 Vikas Model cards to select a '6/11' zone and convert all its voters into yours."
        },
        { 
            name: "Peg Away", 
            effect: "If an opponent has exactly twice the number of voters as you in a zone, discard upto 4 of their voters in that zone."
        },
        { 
            name: "Demonetisation", 
            effect: "Every opponent discards all their resources. Pick and keep half of the discarded resources (rounded up)."
        },
        { 
            name: "Benaami", 
            effect: "Your resource cap increases by +2. Place the +2 resource cap tracker token besides your Player Mat. Any other effects to the resource cap still apply."
        },
        { 
            name: "Booth Capturing", 
            effect: "Every opponent must pay you 2 resources of their choice. Convert 1 voter belonging to every player who fails to pay you."
        },
        { 
            name: "IT Raid", 
            effect: "You will not receive the resources denoted on your next Ideology Card. You will still earn the resources from your ideologue powers and any other active effects."
        },
        { 
            name: "Next Billion Data Points", 
            effect: "The next Conspiracy Card in the draw pile is up for grabs at no cost. All players must vote for who should receive it. They cannot vote for themselves. In case of a tie, vote again."
        },
        { 
            name: "Bankable", 
            effect: "At the start of your next turn, all of your opponents will collectively choose 1 Open Voter card. If you influence the chosen Voter Card, then they get 1 voter each."
        },
        { 
            name: "Time's Up", 
            effect: "Pick one: Get 3 Funds resources or Get 3 Clout resources or Get 3 Media resources or Get 3 Trust resources."
        },
        { 
            name: "A Trip To Goalpara", 
            effect: "The next 3 players after you can select and discard an open Voter Card. They will receive the resources denoted on these cards. New Voter Cards will only open after all 3 cards have been discarded."
        },
        { 
            name: "Cough It Up", 
            effect: "All your opponents evict 1 voter. If a player breaks a majority using this action, all of their opponents get 1 resource of their choice."
        }
    ],
    "us-deck": [
        { 
            name: "Pay It Forward", 
            effect: "Pick an opponent and pick a resource. Whenever they spend that resource, it comes to you instead of going to the Public Reserve. If another such card is played, this one will get discarded."
        },
        { 
            name: "The Spin Doctor", 
            effect: "This is an extra Ideology Card of your choice. Opponents can take this card by paying you as many resources as the Ideologue level this card is on."
        },
        { 
            name: "Block", 
            effect: "Play this immediately out of turn when an opponent plays a Conspiracy Card to negate its effect. or Discard an open Conspiracy Card or Headline Card."
        },
        { 
            name: "Reverse", 
            effect: "When a player uses a Conspiracy Card on you, you may play this card immediately to reverse its effect back to them."
        }
    ],
    "future-deck": [
        {
            name: "Winning Ugly",
            effect: "Draw the top 3 Conspiracy Cards. Keep one and shuffle the other two back in the deck. You don't need to reveal this card to other players. You must now auction the card off, starting at 2 resources."
        },
        {
            name: "Shaken, Not Stirred",
            effect: "All Voter Cards cost any one extra resource in your next turn."
        }
    ],
    "rome-deck": [
        { 
            name: "Acta Diurna", 
            effect: "Pick any Headline Card from the discard pile and have any player resolve its effects."
        },
        { 
            name: "Bellum Gallicum", 
            effect: "The next Conspiracy Card in the draw pile is up for grabs at no cost. All players must vote for who should receive it. They cannot vote for themselves."
        },
        { 
            name: "Rise of the Triumvirate", 
            effect: "Choose an Ideologue. For every 2 Ideology Cards of that Ideologue held by each opponent, they must discard 1 of their voters."
        },
        { 
            name: "Veni, Vidi, Vici", 
            effect: "At the end of your turn, select 1 of your majorities. Discard all your voters in that zone. If any empty area is left in this zone at the start of your next turn, convert all its voters into yours, and fill all remaining areas with your voters."
        }
    ],
    "brexit-deck": [
        { 
            name: "Far From The Madding Crowd", 
            effect: "Reveal this card to all opponents and shuffle it back into the draw pile. If an opponent now buys this card, discard 2 of their voters."
        },
        { 
            name: "A Friendly Rivalry", 
            effect: "Trade 1 of your Ideology Cards with an opponent. If no opponent accepts a trade, you may flip over 1 of your own Ideology Cards."
        }
    ]
};

const cardName = document.getElementById("card-name");
const cardEffect = document.getElementById("card-effect");
const nextCardCost = document.getElementById("next-card-cost");
const buyCardButton = document.getElementById("buy-card-button");
const cardDisplay = document.querySelector(".card-display");
const drawsRemainingElement = document.getElementById("draws-remaining");
const deckButtons = document.querySelectorAll(".deck-selection button");

const MAX_DRAWS = 20;
let drawCount = 0;
let activeDeck = null;
let currentDeckId = null;

function updateDrawsRemaining() {
    drawsRemainingElement.textContent = `Draws remaining: ${MAX_DRAWS - drawCount}`;
}

deckButtons.forEach(button => {
    button.addEventListener("click", () => {
        const deckId = button.id;
        
        // Reset the deck and counter if a different deck is selected
        if (deckId !== currentDeckId) {
            currentDeckId = deckId;
            drawCount = 0;
            const deck = allCards[deckId];
            if (deck && deck.length > 0) {
                activeDeck = [...deck].sort(() => Math.random() - 0.5);
            } else {
                activeDeck = [];
            }
        }

        updateDrawsRemaining();

        if (drawCount >= MAX_DRAWS) {
            nextCardCost.textContent = "Maximum draws reached for this deck.";
            buyCardButton.style.display = "none";
            cardDisplay.classList.add("hidden");
            return;
        }

        if (activeDeck.length > 0) {
            const cost = Math.random() < 0.5 ? 4 : 5;
            nextCardCost.textContent = `Cost: ${cost} resources`;
            buyCardButton.style.display = "block";
            cardDisplay.classList.add("hidden");
            cardName.textContent = "";
            cardEffect.textContent = "";
        } else {
            nextCardCost.textContent = "No more cards in this deck!";
            buyCardButton.style.display = "none";
            cardDisplay.classList.add("hidden");
        }
    });
});

buyCardButton.addEventListener("click", () => {
    if (activeDeck && activeDeck.length > 0 && drawCount < MAX_DRAWS) {
        const pickedCard = activeDeck.shift(); // Remove the top card from the deck
        drawCount++;
        updateDrawsRemaining();

        cardDisplay.classList.remove("hidden");
        cardName.textContent = pickedCard.name;
        cardEffect.textContent = pickedCard.effect;

        nextCardCost.textContent = "";
        buyCardButton.style.display = "none";
    }
});

// Initial state
updateDrawsRemaining();