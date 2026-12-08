
import dotenv from 'dotenv';
import { mkdir, writeFile } from 'node:fs/promises';

dotenv.config();

const spaceId = process.env.CONTENTFUL_SPACE_ID;
const accessToken = process.env.CONTENTFUL_ACCESS_TOKEN;

if (!spaceId || !accessToken) {
    throw new Error(
        'Missing Contentful environment variables. Check your .env file.'
    );
}

const environmentDirectory = 'src/environments';

await mkdir(environmentDirectory, { recursive: true });

const createEnvironment = (production) => `
export const environment = {
  production: ${production},
  contentful: {
    spaceId: '${spaceId}',
    accessToken: '${accessToken}',
  },
};
`;

await Promise.all([
    writeFile(
        `${environmentDirectory}/environment.ts`,
        createEnvironment(false)
    ),
    writeFile(
        `${environmentDirectory}/environment.prod.ts`,
        createEnvironment(true)
    ),
]);

console.log('Angular environment files generated successfully.');
