import { assertRelease, loadLocalEnvironment } from '../server/config';
loadLocalEnvironment(process.cwd());
assertRelease();
