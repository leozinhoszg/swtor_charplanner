const fs = require('fs');
const https = require('https');
const path = require('path');

const builds = [
    'corruption',
    'darkness',
    'deception',
    'engineering',
    'fury',
    'hatred',
    'immortal',
    'innovative-ordnance',
    'lethality',
    'lightning',
    'madness',
    'marksmanship',
    'medicine',
    'pyrotech',
    'rage',
    'shield-tech',
    'vengeance',
    'virulence'
];

const destDir = path.join(__dirname, 'img', 'icons');

if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
}

function downloadFile(url, dest) {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(dest);
        https.get(url, (response) => {
            if (response.statusCode === 200) {
                response.pipe(file);
                file.on('finish', () => {
                    file.close();
                    resolve(true);
                });
            } else {
                file.close();
                if (fs.existsSync(dest)) fs.unlinkSync(dest);
                resolve(false);
            }
        }).on('error', (err) => {
            file.close();
            if (fs.existsSync(dest)) fs.unlinkSync(dest);
            resolve(false);
        });
    });
}

async function processBuild(buildName) {
    const filepath = path.join(__dirname, buildName);

    if (!fs.existsSync(filepath)) {
        console.log(`File not found: ${buildName}`);
        return { file: buildName, total: 0, downloaded: 0, skipped: 0, failed: 0 };
    }

    const content = fs.readFileSync(filepath, 'utf8');
    const matches = content.match(/\/img\/icons\/[^"']+\.png/g);

    if (!matches) {
        console.log(`No images found in: ${buildName}`);
        return { file: buildName, total: 0, downloaded: 0, skipped: 0, failed: 0 };
    }

    const unique = [...new Set(matches)];
    console.log(`\nProcessing ${buildName}: ${unique.length} unique images`);

    let downloaded = 0;
    let skipped = 0;
    let failed = 0;

    for (const imgPath of unique) {
        const imgName = path.basename(imgPath);
        const destPath = path.join(destDir, imgName);

        if (fs.existsSync(destPath)) {
            skipped++;
            continue;
        }

        const imgUrl = `https://parsely.io${imgPath}`;
        const success = await downloadFile(imgUrl, destPath);

        if (success) {
            downloaded++;
            console.log(`  Downloaded: ${imgName}`);
        } else {
            failed++;
            console.log(`  Failed: ${imgName}`);
        }
    }

    console.log(`  Results: ${downloaded} downloaded, ${skipped} skipped, ${failed} failed`);
    return { file: buildName, total: unique.length, downloaded, skipped, failed };
}

async function main() {
    console.log('Starting batch download of combat style icons...\n');

    const results = [];
    for (const build of builds) {
        const result = await processBuild(build);
        results.push(result);
    }

    console.log('\n=== SUMMARY ===');
    let totalDownloaded = 0;
    let totalSkipped = 0;
    let totalFailed = 0;

    for (const r of results) {
        console.log(`${r.file}: ${r.total} images (${r.downloaded} new, ${r.skipped} skipped, ${r.failed} failed)`);
        totalDownloaded += r.downloaded;
        totalSkipped += r.skipped;
        totalFailed += r.failed;
    }

    console.log(`\nTOTAL: ${totalDownloaded} downloaded, ${totalSkipped} skipped, ${totalFailed} failed`);
}

main();
