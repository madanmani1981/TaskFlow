import { createApp } from './app.js';

const port = process.env.PORT || 5000;

createApp()
  .then((app) => {
    app.listen(port, () => {
      console.log(`TaskFlow API running on port ${port}`);
    });
  })
  .catch((error) => {
    console.error('Failed to start TaskFlow API', error);
    process.exit(1);
  });
