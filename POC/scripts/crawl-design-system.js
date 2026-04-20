const { chromium } = require('playwright');
const TurndownService = require('turndown');
const fs = require('fs-extra');
const path = require('path');

const turndownService = new TurndownService();

// Custom rules for turndown to handle Bootstrap's specific elements better
turndownService.addRule('bootstrapExamples', {
  filter: (node) => node.classList.contains('bd-example'),
  replacement: (content, node) => {
    return '\n\n**Example:**\n```html\n' + node.innerHTML.trim() + '\n```\n\n';
  }
});

const PAGES = [
  {
    name: 'buttons',
    url: 'https://getbootstrap.com/docs/5.3/components/buttons/',
    selector: '.bd-content'
  },
  {
    name: 'typography',
    url: 'https://getbootstrap.com/docs/5.3/content/typography/',
    selector: '.bd-content'
  },
  {
    name: 'accessibility',
    url: 'https://getbootstrap.com/docs/5.3/getting-started/accessibility/',
    selector: '.bd-content'
  },
  {
    name: 'forms',
    url: 'https://getbootstrap.com/docs/5.3/forms/overview/',
    selector: '.bd-content'
  }
];

async function crawl() {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  const outputDir = path.join(__dirname, '..', '.github', 'guidelines');
  await fs.ensureDir(outputDir);

  for (const pageInfo of PAGES) {
    console.log(`Crawling ${pageInfo.name} from ${pageInfo.url}...`);
    try {
      await page.goto(pageInfo.url, { waitUntil: 'domcontentloaded' });
      
      const content = await page.evaluate((sel) => {
        const element = document.querySelector(sel);
        if (!element) return null;

        // Remove things we don't want in the guidelines
        const toRemove = element.querySelectorAll('.bd-callout-info, .bd-ads, button.btn-clipboard');
        toRemove.forEach(el => el.remove());

        return element.innerHTML;
      }, pageInfo.selector);

      if (content) {
        let markdown = turndownService.turndown(content);
        
        // Add Header
        markdown = `# ${pageInfo.name.toUpperCase()} GUIDELINES\n\nSource: ${pageInfo.url}\n\n` + markdown;

        const filePath = path.join(outputDir, `${pageInfo.name}.md`);
        await fs.writeFile(filePath, markdown);
        console.log(`Saved ${pageInfo.name}.md`);
      } else {
        console.warn(`Could not find selector ${pageInfo.selector} on ${pageInfo.url}`);
      }
    } catch (error) {
      console.error(`Error crawling ${pageInfo.name}:`, error.message);
    }
  }

  await browser.close();
}

crawl().catch(console.error);
