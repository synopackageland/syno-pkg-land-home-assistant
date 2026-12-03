#!/usr/bin/env node
// Stable tag -> DSM version. Keep all wrapper-owned changes under synology/.
import {readFileSync, writeFileSync} from 'node:fs';
const [tag, build, mode] = process.argv.slice(2);
const match = /^v?((?:0|[1-9][0-9]*)\.(?:0|[1-9][0-9]*)\.(?:0|[1-9][0-9]*))$/.exec(tag ?? '');
const file = new URL('./dsm-package.yaml', import.meta.url);
const source = readFileSync(file, 'utf8');
const current = /^build: (\d+)\s*$/m.exec(source);
const currentVersion = /^version: (.+)$/m.exec(source);
if (!match || !/^[1-9][0-9]{0,3}$/.test(build ?? '') || !current || !currentVersion)
  throw new Error('Use a stable [v]X.Y.Z tag and a packaging build from 1 to 9999.');
if (match[1] === currentVersion[1] ? Number(build) <= Number(current[1]) : build !== '1')
  throw new Error('Use build 1 for a new upstream version or increase the build for the current version.');
if (mode !== '--validate') writeFileSync(file, source.replace(/^version: .+$/m, `version: ${match[1]}`).replace(/^build: \d+\s*$/m, `build: ${Number(build)}`));
