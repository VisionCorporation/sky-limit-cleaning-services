import { existsSync, readdirSync } from 'node:fs';
import path from 'node:path';

export default async function handler(req, res) {
    const root = process.cwd();

    const distPath = path.join(root, 'dist');
    const appPath = path.join(
        distPath,
        'sky-limit-cleaning-services'
    );

    const serverPath = path.join(
        appPath,
        'server',
        'server.mjs'
    );

    console.log('Function working directory:', root);
    console.log('Dist directory exists:', existsSync(distPath));
    console.log('Angular output exists:', existsSync(appPath));
    console.log('Server bundle exists:', existsSync(serverPath));

    if (existsSync(distPath)) {
        console.log('Dist contents:', readdirSync(distPath));
    }

    if (!existsSync(serverPath)) {
        res.statusCode = 500;
        res.end('Angular SSR server bundle is missing from the deployment.');
        return;
    }

    const { reqHandler } = await import(serverPath);

    return reqHandler(req, res);
}