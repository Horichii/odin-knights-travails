function getValidMoves([x, y]) {
    const possibleMoves = [
        [x+2, y+1], [x+2, y-1], [x-2, y+1], [x-2, y-1],
        [x+1, y+2], [x+1, y-2], [x-1, y+2], [x-1, y-2]
    ];
    return possibleMoves.filter((move) => {

        let nextX = move[0];
        let nextY = move[1];
        return (nextX >= 0 && nextX <= 7) && (nextY >=0 && nextY <= 7);
    })
}

function knightMoves(start, end) {
    let queue = [[start]];
    
    let visited = new Set();
    visited.add(start.toString());    
    
    while (queue.length > 0) {
        
        let current = queue.shift();

        let currentPosition = current[current.length - 1];
        
        if (currentPosition[0] === end[0] && currentPosition[1] === end[1]) {
            console.log(`You made it in ${current.length - 1} moves! Here's your path:`);
            current.forEach(coordinate => console.log(coordinate));
            return current;
        }

        let validMoves = getValidMoves(currentPosition);
        
        validMoves.forEach(move => {
            
            let moveString = move.toString();
            
            if (!visited.has(moveString)) {
                
                visited.add(moveString);
                
                let newPath = [...current, move];
                
                queue.push(newPath);
            }
        });

    } 
}

knightMoves([0, 0], [1, 2]);
knightMoves([0,0],[3,3]);
knightMoves([3,3],[0,0]);
knightMoves([0,0],[7,7]);
knightMoves([0, 0], [0, 0]);
