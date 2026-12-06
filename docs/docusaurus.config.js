// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'go-dims',
  tagline: '🚀 Fast, on-the-fly dynamic image management server, written in Go.',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://beetlebug.github.io/',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/go-dims/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'beetlebugorg', // Usually your GitHub org/user name.
  projectName: 'go-dims', // Usually your repo name.

  onBrokenLinks: 'throw',

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  plugins: [
    [
      './kit/plugin.js',
      {
        menu: {url: 'https://beetlebug.org/go-dims/', glyph: 'gd', name: 'go-dims', note: 'Image server in Go'},
        glyph: 'gd',
        name: 'go-dims',
        links: [
          {href: '/', label: 'Docs', keep: true},
          {href: 'https://github.com/beetlebugorg/go-dims', label: 'GitHub'},
        ],
        sibs: [{href: 'https://beetlebug.org/mod_dims/', label: 'mod_dims'}],
      },
    ],
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'img/image.jpg',
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'go-dims',
        logo: {
          alt: 'Logo',
          src: 'img/image.png',
        },
        items: [
          {
            href: 'https://github.com/beetlebugorg/go-dims',
            position: 'right',
            className: 'header-github-link',
            'aria-label': 'GitHub  repository',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [],
        copyright: `Copyright © ${new Date().getFullYear()} Jeremy Collins.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
