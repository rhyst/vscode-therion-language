const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');

const syntaxesDir = path.join(__dirname, 'syntaxes');

// Read all YAML files in syntaxes directory
fs.readdir(syntaxesDir, (err, files) => {
  if (err) {
    console.error('Error reading syntaxes directory:', err);
    process.exit(1);
  }

  files.forEach(file => {
    if (path.extname(file) === '.yaml') {
      const yamlPath = path.join(syntaxesDir, file);
      const jsonPath = path.join(syntaxesDir, file.replace('.yaml', '.json'));
      
      try {
        const yamlContent = fs.readFileSync(yamlPath, 'utf8');
        const jsonContent = yaml.load(yamlContent);
        fs.writeFileSync(jsonPath, JSON.stringify(jsonContent, null, 2));
        console.log(`Converted ${file} to ${path.basename(jsonPath)}`);
      } catch (error) {
        console.error(`Error converting ${file}:`, error);
      }
    }
  });
});