Package.describe({
  name: 'exchangerateapinet:exchangerateapi',
  version: '0.1.0',
  summary: 'Meteor wrapper for exchangerateapi.net (latest + historical)',
  git: 'https://github.com/exchangerateapinet/exchangerateapi-meteor',
  documentation: 'README.md'
});

Npm.depends({
  '@exchangerateapinet/exchangerateapi-js': '0.1.4'
});

Package.onUse(function (api) {
  api.versionsFrom('2.5');
  api.mainModule('src/server.js', 'server');
});


