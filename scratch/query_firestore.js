import fs from 'fs';

async function checkFirestore() {
  const config = JSON.parse(fs.readFileSync('./firebase-applet-config.json', 'utf8'));
  const url = `https://firestore.googleapis.com/v1/projects/${config.projectId}/databases/${config.firestoreDatabaseId}/documents/blog_posts?key=${config.apiKey}`;
  
  const res = await fetch(url);
  const data = await res.json();
  if (data.error) {
    console.error('Firestore REST error:', data.error);
    return;
  }
  
  console.log('Total documents:', data.documents ? data.documents.length : 0);
  if (data.documents) {
    for (const doc of data.documents) {
      const f = doc.fields || {};
      const title = f.title?.stringValue || 'Untitled';
      const slug = f.slug?.stringValue || 'no-slug';
      const content = f.content?.stringValue || '';
      console.log('ID:', doc.name.split('/').pop());
      console.log('Title:', title);
      console.log('Slug:', slug);
      console.log('Content Length:', content.length);
      console.log('Content Ends With:', JSON.stringify(content.slice(-150)));
      console.log('Tags:', f.tags?.arrayValue?.values?.map(v => v.stringValue));
      console.log('----------------------------------------------------');
    }
  }
}

checkFirestore().catch(console.error);
