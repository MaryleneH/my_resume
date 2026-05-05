const fs = require('fs');
const files = ['index.html', 'index-en.html', 'experience.html', 'experience-en.html', 'work.html', 'work-en.html', 'skills.html', 'skills-en.html'];
files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/href="\//g, 'href="');
  content = content.replace(/src="\//g, 'src="');
  fs.writeFileSync(file, content);
});
console.log('Fixed HTML paths');
