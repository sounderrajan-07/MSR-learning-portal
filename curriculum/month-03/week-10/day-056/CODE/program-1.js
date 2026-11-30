import path from 'node:path';
import os from 'node:os';
console.log('Joined:', path.join('curriculum', 'month-01', 'README.md'));
console.log('CPUs:', os.cpus().length);
