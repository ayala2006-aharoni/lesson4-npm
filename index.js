
import fs from 'fs';
import lpad from 'left-pad';
import { upperCase } from 'upper-case';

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
   

