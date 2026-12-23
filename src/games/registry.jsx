import React from 'react';
import Puzzle from './Puzzle.jsx';
import Music from './Music.jsx';
import Sudoku from './Sudoku.jsx';
import Rhythm from './Rhythm.jsx';
import Guitar from './guitar/Guitar.jsx';
import Delibird from "./Delibird.jsx";
export const components={sudoku:Sudoku,rhythm:Rhythm,guitar:Guitar,delibird:Delibird,chatot:Music,...Object.fromEntries(["voltorb","ditto","rotom"].map(game=>[game,props=><Puzzle {...props} game={game}/>]))};
