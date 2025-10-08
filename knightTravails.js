function knightMoves(start, end) {
  if (!isValidSquare(start) || !isValidSquare(end)) {
    console.log("Invalid board coordinates! Use [0-7, 0-7].");
    return;
  }

  const moves = [
    [2, 1], [2, -1], [-2, 1], [-2, -1],
    [1, 2], [1, -2], [-1, 2], [-1, -2],
  ];

  function isValidSquare([x, y]) {
    return x >= 0 && y >= 0 && x < 8 && y < 8;
  }

  const queue = [[start]];  
  const visited = new Set();
  visited.add(start.toString());  

  while (queue.length > 0) {
    const path = queue.shift();   
    const current = path[path.length - 1]; 

    if (current[0] === end[0] && current[1] === end[1]) {
      console.log(`You made it in ${path.length - 1} moves! Here's your path:`);
      path.forEach(pos => console.log(pos));
      return path;
    }

    for (let [dx, dy] of moves) {
      const next = [current[0] + dx, current[1] + dy];

      if (isValidSquare(next) && !visited.has(next.toString())) {
        visited.add(next.toString());
        queue.push([...path, next]); 
      }
    }
  }

  return null; 
}
// Example test cases:
knightMoves([0, 0], [1, 2]);
knightMoves([0, 0], [3, 3]);
knightMoves([3, 3], [0, 0]);
knightMoves([0, 0], [7, 7]);