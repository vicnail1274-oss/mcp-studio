#!/usr/bin/env node

import { run } from '@oclif/core';

run()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('Error:', err);
    process.exit(1);
  });
