import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure DevEco Studio paths
const DEVECO_STUDIO_DIR = 'E:\\DevEco Studio';
const HDC_PATH = path.join(DEVECO_STUDIO_DIR, 'sdk', 'default', 'openharmony', 'toolchains');
const OHPM_PATH = path.join(DEVECO_STUDIO_DIR, 'tools', 'ohpm', 'bin');
const HVIGOR_PATH = path.join(DEVECO_STUDIO_DIR, 'tools', 'hvigor', 'bin');
const DEVECO_SDK_HOME = path.join(DEVECO_STUDIO_DIR, 'sdk');

if (!fs.existsSync(HDC_PATH) || !fs.existsSync(OHPM_PATH) || !fs.existsSync(HVIGOR_PATH)) {
    console.error('Error: DevEco Studio tools not found. Please ensure DevEco Studio is installed at E:\\DevEco Studio.');
    process.exit(1);
}

// Set environment variables for the child processes
const env = { 
    ...process.env, 
    PATH: `${HDC_PATH};${OHPM_PATH};${HVIGOR_PATH};${process.env.PATH}`,
    DEVECO_SDK_HOME
};

const execute = (command, cwd) => {
    console.log(`\n> Executing: ${command}`);
    try {
        execSync(command, { stdio: 'inherit', cwd, env });
    } catch (error) {
        console.error(`\n[Error] Failed to execute: ${command}`);
        process.exit(1);
    }
};

const rootDir = path.resolve(__dirname, '..');
const harmonyDir = path.join(rootDir, 'harmony');

// 1. Build Taro App
console.log('\n=== 1. Building Taro Harmony Bundle ===');
execute('npm run build:harmony-hybrid', rootDir);

// 2. Check for connected devices
console.log('\n=== 2. Checking connected devices (HDC) ===');
try {
    const devices = execSync('hdc list targets', { encoding: 'utf-8', env }).trim();
    if (devices.includes('Empty') || devices.includes('No device') || devices === '[Empty]') {
        console.error('\n[Error] No connected HarmonyOS devices or emulators found.');
        console.error('Please start a HarmonyOS emulator from DevEco Studio first.');
        process.exit(1);
    }
    console.log('Devices found:\n' + devices);
} catch (e) {
    console.error('\n[Error] Failed to check devices via hdc.');
    process.exit(1);
}

// 3. Run ohpm install
console.log('\n=== 3. Installing HarmonyOS dependencies (OHPM) ===');
execute('ohpm.bat install', harmonyDir);

// 4. Build the Hap
console.log('\n=== 4. Building Native App (Hvigor) ===');
// Stop daemon just in case it caches bad env vars
execute('hvigorw.bat --stop-daemon', harmonyDir);
execute('hvigorw.bat clean assembleHap --mode module -p product=default -p buildMode=debug', harmonyDir);

// 5. Install the Hap
console.log('\n=== 5. Installing the App ===');
const hapPath = path.join(harmonyDir, 'entry', 'build', 'default', 'outputs', 'default', 'entry-default-signed.hap');
if (!fs.existsSync(hapPath)) {
    console.error(`\n[Error] Cannot find generated Hap at ${hapPath}`);
    process.exit(1);
}
execute(`hdc.exe install -r "${hapPath}"`, harmonyDir);

// 6. Launch the App
console.log('\n=== 6. Launching the App ===');
const bundleName = 'com.example.rnpetcare';
const abilityName = 'EntryAbility';
execute(`hdc.exe shell aa start -a ${abilityName} -b ${bundleName}`, harmonyDir);

console.log('\n✅ Successfully launched the HarmonyOS app!');
