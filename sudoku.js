const fs = require('fs')

function read() {
  return fs.readFileSync('./puzzles.txt', 'utf-8')
}

function solve() {
  console.log('solve');
}

function isSolved() {
  console.log('isSolved');
}

function prettyBoard() {
  /**
   * Принимает игровое поле в том формате, в котором его вернули из функции solve.
   * Выводит в консоль/терминал судоку.
   * Подумай, как симпатичнее его вывести.
   */
}

module.exports = { read }
