const reporter = require('cucumber-html-reporter');
const fs = require('fs');
const path = require('path');

const options = {
    theme: 'bootstrap',
    jsonFile: 'test-results/cucumber-report.json',
    output: 'test-results/cucumber-report-detailed.html',
    reportSuiteAsScenarios: true,
    scenarioTimestamp: true,
    launchReport: false,
    metadata: {
        'App Version': '1.0.0',
        'Test Environment': 'Development',
        'Browser': 'Chromium',
        'Platform': process.platform,
        'Parallel': 'Scenarios',
        'Executed': 'Local',
        'Video': 'Yes',
        'Screenshots': 'Yes'
    }
};

// Ensure test-results directory exists
const dir = 'test-results';
if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
}

// Generate report if JSON file exists
if (fs.existsSync(options.jsonFile)) {
    try {
        reporter.generate(options);
        console.log('\nDetailed HTML report generated successfully!');
        console.log(`Report saved to: ${options.output}`);

        // Read the generated HTML and enhance it with media links
        enhanceReportWithMedia();
    } catch (err) {
        console.error('Error generating report:', err);
        process.exit(1);
    }
} else {
    console.log('⚠️  JSON report file not found. Run tests first.');
}

function enhanceReportWithMedia() {
    try {
        let htmlContent = fs.readFileSync(options.output, 'utf-8');
        
        // Get videos
        const videosDir = 'test-results/videos';
        const screenshotsDir = 'test-results/screenshots';
        
        let videosList = [];
        let screenshotsList = [];
        
        if (fs.existsSync(videosDir)) {
            videosList = fs.readdirSync(videosDir).map(file => ({
                name: file,
                path: `./videos/${file}`
            }));
        }
        
        if (fs.existsSync(screenshotsDir)) {
            screenshotsList = fs.readdirSync(screenshotsDir).map(file => ({
                name: file,
                path: `./screenshots/${file}`
            }));
        }
        
        // Create media section HTML
        let mediaHtml = '<div class="media-section" style="margin-top: 40px; padding: 20px; background-color: #f5f5f5; border-radius: 5px;">';
        mediaHtml += '<h2>📹 Test Artifacts</h2>';
        
        if (videosList.length > 0) {
            mediaHtml += '<h3>Videos</h3>';
            mediaHtml += '<div class="videos-container">';
            videosList.forEach(video => {
                mediaHtml += `
                    <div class="video-item" style="margin: 10px 0;">
                        <p><strong>${video.name}</strong></p>
                        <video width="400" height="300" controls style="border: 1px solid #ddd; border-radius: 3px;">
                            <source src="${video.path}" type="video/webm">
                            Your browser does not support the video tag.
                        </video>
                    </div>
                `;
            });
            mediaHtml += '</div>';
        }
        
        if (screenshotsList.length > 0) {
            mediaHtml += '<h3 style="margin-top: 20px;">📸 Screenshots</h3>';
            mediaHtml += '<div class="screenshots-container">';
            screenshotsList.forEach(screenshot => {
                mediaHtml += `
                    <div class="screenshot-item" style="margin: 10px 0; display: inline-block; margin-right: 20px;">
                        <p><strong>${screenshot.name}</strong></p>
                        <img src="${screenshot.path}" alt="${screenshot.name}" style="max-width: 400px; border: 1px solid #ddd; border-radius: 3px;" />
                    </div>
                `;
            });
            mediaHtml += '</div>';
        }
        
        mediaHtml += '</div>';
        
        // Insert media section before closing body tag
        htmlContent = htmlContent.replace('</body>', mediaHtml + '</body>');
        
        // Write enhanced HTML back
        fs.writeFileSync(options.output, htmlContent);
        
        console.log(' Media artifacts attached to report!');
        if (videosList.length > 0) console.log(`   📹 Videos: ${videosList.length}`);
        if (screenshotsList.length > 0) console.log(`   📸 Screenshots: ${screenshotsList.length}`);
        
    } catch (err) {
        console.error('Error enhancing report with media:', err);
    }
}

