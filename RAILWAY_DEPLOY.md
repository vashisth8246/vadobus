# Deploy VadoBus on Railway

VadoBus is a static HTML, CSS, and JavaScript app. The included `server.js` serves those files without third-party packages and listens on Railway's injected `PORT` at `0.0.0.0`.

## Deploy from GitHub

1. In Railway, create a project and choose **Deploy from GitHub repo**.
2. Select `vashisth8246/vadobus` and deploy the `main` branch as a service.
3. Railway detects `package.json` and starts the app with `npm start`.
4. After the deployment is healthy, open the service's **Settings** and generate a public domain under **Networking**.

No build command, environment variables, or external npm packages are needed. Railway supplies `PORT` automatically.
