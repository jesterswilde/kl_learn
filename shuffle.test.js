const fs = require('fs');
const path = require('path');

const lessonCode = fs.readFileSync(path.join(__dirname, 'lesson_1.js'), 'utf8');
eval(lessonCode);

describe('shuffleAssignment', () => {
    test('should have at least 30 cards moved from their original position', () => {
        const suits = "♠♥♣♦";
        const ranks = ["A", "K", "J", "10", "9", "8", "7", "6", "5", "4", "3", "2", "1"];
        const orderedDeck = [];
        
        for(let i = 0; i < suits.length; i++){
            for(let j = 0; j < ranks.length; j++){
                orderedDeck.push(ranks[j] + suits[i]);
            }
        }
        
        const shuffledDeck = shuffleAssignment();
        
        let movedCount = 0;
        for (let i = 0; i < orderedDeck.length; i++) {
            if (orderedDeck[i] !== shuffledDeck[i]) {
                movedCount++;
            }
        }
        
        expect(movedCount).toBeGreaterThanOrEqual(30);
    });
}); 