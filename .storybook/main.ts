import { fileURLToPath } from "node:url";
import path, { dirname } from 'path';
import type { StorybookConfig } from '@storybook/server-webpack5';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const config: StorybookConfig = {
  stories: ['../templates/ds/**/*.stories.ts'],
  addons: ['@storybook/addon-docs'],
  framework: {
    name: '@storybook/server-webpack5',
    options: {},
  },
  watchFiles: ['../templates/ds/**/*.twig'],
  webpackFinal: async (config) => {
    config.module ??= { rules: [] };
    config.module.rules ??= [];
    config.module.rules.push({
      test: /\.ts$/,
      use: [
        {
          loader: 'ts-loader',
          options: {
            configFile: path.resolve(__dirname, '../tsconfig.storybook.json'),
            transpileOnly: true,
          },
        },
      ],
      exclude: /node_modules/,
    });
    config.module.rules.push({
      test: /\.scss$/,
      use: ['style-loader', 'css-loader', 'sass-loader'],
    });
    config.module.rules.push({
      test: /\.(woff|woff2)$/,
      type: 'asset/resource',
    });
    config.resolve ??= {};
    config.resolve.extensions = [...(config.resolve.extensions ?? []), '.ts'];
    return config;
  },
};

export default config;
