
import fs from 'fs';
import lpad from 'left-pad';
import { upperCase } from 'upper-case';
import color from 'colors';

fs.writeFileSync('ex1.txt', '', 'utf8');
for(let i=0;i<15;i++)
{
    const st="hello world"
    const padded = lpad(st, 30, ' ');

  // העלאת אותיות בעזרת חבילה upper-case
  const result = upperCase(padded);

  // הדפסה לקונסול ולקובץ
  console.log(result);
  fs.appendFileSync('ex1.txt', result + '\n', 'utf8');
}

fs.writeFileSync('ex2.txt', '', 'utf8');
fs.appendFileSync('ex2.txt', 'freezer'+ '\n', 'utf8');
fs.appendFileSync('ex2.txt', 'floor' + '\n', 'utf8');
fs.appendFileSync('ex2.txt', 'table' + '\n', 'utf8');
fs.appendFileSync('ex2.txt', 'chair' + '\n', 'utf8');

const content = fs.readFileSync('ex2.txt', 'utf8').split('\n');

console.log(color.blue(content[0]));
console.log(color.green(content[1]));
console.log(color.yellow(content[2]));
console.log(color.red(content[3]));


color.setTheme({
    info: 'green',
    warn: 'yellow',
    error: 'red'
  });
  
  console.log('זה מידע'.info);
  console.log('זו אזהרה'.warn);
  console.log('זו שגיאה'.error);


   

