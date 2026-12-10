const os = require('os');
const path = require('path');
const fs = require('fs');

console.log('Operating System:', os.type());
console.log('Platform:', os.platform());
console.log('Architecture:', os.arch());
console.log('Home Directory:', os.homedir());
console.log('Total Memory:', os.totalmem());
console.log('Free Memory in GB:', (os.freemem() / (1024 * 1024 * 1024)).toFixed(2));
console.log('Current Working Directory:', path.resolve('.'));

const filePath = path.join(os.homedir(), 'example.txt');

fs.writeFile(filePath, 'Hello, World, Shivansh!', (err) => {
    if (err) {
        return console.error('Error writing file:', err);
    }
    console.log('File written successfully at:', filePath);

    fs.readFile(filePath, 'utf8', (readErr, data) => {
        if (readErr) {
            return console.error('Error reading file:', readErr);
        }
        console.log('File contents:', data);
    });
});
