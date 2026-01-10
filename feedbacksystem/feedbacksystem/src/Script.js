
export const addTile = (subjectName, tiles, setTiles) => {
    if (subjectName) {
      setTiles([...tiles, subjectName]); // Add the subject to the tiles array
    }
  };
  
  