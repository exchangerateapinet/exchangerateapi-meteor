# exchangerateapi-meteor

Meteor wrapper around the npm package `@exchangerateapinet/exchangerateapi-js`.

- Website: [exchangerateapi.net](https://exchangerateapi.net)

## Install in your Meteor app

```bash
meteor add exchangerateapinet:exchangerateapi
```

## Usage (server)

```js
import { createClient } from 'meteor/exchangerateapinet:exchangerateapi';

const client = createClient(process.env.EXCHANGERATEAPI_KEY);

// Latest
const latest = await client.getLatest({ base: 'USD' });
const subset = await client.getLatest({ base: 'EUR', symbols: ['USD','GBP','JPY'] });

// Historical
const hist = await client.getHistorical({ date: '2024-01-02', base: 'USD' });
```

## Free usage

A generous free tier is available for development and light workloads.
Check the current limits on [exchangerateapi.net](https://exchangerateapi.net).

## Publish

- Ensure you are logged in to Meteor: `meteor login`
- From this package folder, run: `meteor publish`
