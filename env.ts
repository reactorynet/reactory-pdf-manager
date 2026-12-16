/**
 * The environment variables this module uses, shown on the `/environment` page.
 * Set `secret: true` for a value that must never be shown.
 */
const env = [
  {
    key: 'APP_DATA_ROOT',
    description: 'Root folder for application data and CDN content that the server reads and writes. REACTORY_DATA is used when this is not set.',
  },
  {
    key: 'APP_SYSTEM_FONTS',
    description: 'Folder that holds the fonts used when PDF documents are rendered.',
  },
];

export default env;
