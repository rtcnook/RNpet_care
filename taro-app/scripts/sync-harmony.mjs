import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sourceDir = path.resolve(__dirname, '../dist');
const destDir = path.resolve(__dirname, '../harmony/entry/src/main/resources/rawfile');

try {
    console.log(`[sync-harmony] Starting sync...`);
    console.log(`[sync-harmony] Source: ${sourceDir}`);
    console.log(`[sync-harmony] Destination: ${destDir}`);
    
    // Create destination if it doesn't exist
    if (!fs.existsSync(destDir)) {
        fs.mkdirSync(destDir, { recursive: true });
    }

    // copySync is not available in all node versions but cpSync is available in v16.7.0+
    fs.cpSync(sourceDir, destDir, { recursive: true });
    console.log(`[sync-harmony] Sync completed successfully.`);
} catch (error) {
    console.error(`[sync-harmony] Error during sync:`, error);
    process.exit(1);
}
