/** Display the nearest reachable Git tag in both the site and the book. */
import { spawnSync } from 'node:child_process';

const tag = spawnSync('git', ['describe', '--tags', '--abbrev=0'], { encoding: 'utf8' });

export default {
  name: 'Book version',
  roles: [{
    name: 'book-version',
    body: { type: 'string' },
    /** Use the supplied fallback when building from an untagged source archive. */
    run(data) {
      return [{ type: 'text', value: tag.status === 0 ? tag.stdout.trim() : data.body }];
    },
  }],
};
