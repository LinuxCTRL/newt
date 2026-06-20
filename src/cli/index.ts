#!/usr/bin/env bun
import { runPrompts } from './prompts';
import { generate } from '../core/generator';

async function main() {
  const answers = await runPrompts();
  await generate(answers);
  console.log(`\n✦  Done! cd ${answers.name} and check the README to get started.\n`);
}

main().catch((err) => {
  console.error('Something went wrong:', err);
  process.exit(1);
});
