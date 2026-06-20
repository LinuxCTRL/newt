import * as p from '@clack/prompts';
import type { Language, LanguageEntry, Framework, Dep, ProjectAnswers } from '../core/types';
import { languages, getLanguage, getFramework } from '../core/registry';

export async function runPrompts(): Promise<ProjectAnswers> {
  console.log('');
  p.intro('✦  newt — project scaffold generator');

  const language = await p.select({
    message: 'First thing\'s first: what language are we building with?',
    options: languages.map((l: LanguageEntry) => ({
      value: l.id,
      label: l.name,
    })),
  });

  if (p.isCancel(language)) {
    p.cancel('Cancelled.');
    process.exit(0);
  }

  const langEntry = getLanguage(language)!;

  const frameworkChoice = await p.select({
    message: `Nice! Which framework sparks joy?`,
    options: langEntry.frameworks.map((f: Framework) => ({
      value: f.id,
      label: f.name,
      hint: f.description,
    })),
  });

  if (p.isCancel(frameworkChoice)) {
    p.cancel('Cancelled.');
    process.exit(0);
  }

  const framework = getFramework(language, frameworkChoice)!;

  const chosenDeps = await p.multiselect({
    message: 'Let\'s kit it out. What else do you need?',
    options: framework.deps.map((d: Dep) => ({
      value: d,
      label: d.name,
      hint: d.description,
    })),
    required: false,
  });

  if (p.isCancel(chosenDeps)) {
    p.cancel('Cancelled.');
    process.exit(0);
  }

  const name = await p.text({
    message: 'What shall we call this masterpiece?',
    placeholder: 'my-app',
    validate: (val: string) => {
      if (!val || val.trim().length === 0) return 'Please enter a project name';
      if (!/^[a-z0-9][a-z0-9._-]*$/i.test(val)) return 'Project name can only contain letters, numbers, hyphens, dots, and underscores';
    },
  });

  if (p.isCancel(name)) {
    p.cancel('Cancelled.');
    process.exit(0);
  }

  const directory: string | symbol = await p.text({
    message: 'Where should we put it? (relative to current dir)',
    placeholder: '.',
    initialValue: '.',
  });

  if (p.isCancel(directory)) {
    p.cancel('Cancelled.');
    process.exit(0);
  }

  p.outro('Let\'s go! 🚀');

  return {
    language,
    framework,
    deps: chosenDeps,
    name: name.trim(),
    directory: directory === '.' ? '' : directory.trim(),
  };
}
