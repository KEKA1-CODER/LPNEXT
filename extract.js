const fs = require('fs');
const path = require('path');
const os = require('os');

const logPath = path.join(os.homedir(), '.gemini', 'antigravity', 'brain', '9a840dc6-5fe6-40a9-9d49-9e9cb7bd0798', '.system_generated', 'logs', 'overview.txt');

try {
    const content = fs.readFileSync(logPath, 'utf8');
    const regex = /```tsx\s*([\s\S]*?)(?:\s*)```/g;
    let match;
    let lastMatch;

    while ((match = regex.exec(content)) !== null) {
        if (match[1].includes("export default function ClientsSection")) {
            lastMatch = match[1];
        }
    }

    if (lastMatch) {
        const dest = path.join(os.homedir(), 'Documents', 'LP NEXT', 'components', 'ui', 'ClientsSection.tsx');
        fs.writeFileSync(dest, lastMatch);
        console.log('Success: Wrote to ' + dest);
    } else {
        console.log('Not found in log file.');
    }
} catch (e) {
    console.error(e);
}
