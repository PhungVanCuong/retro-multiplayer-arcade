const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/web-B8phCA95.js",
      "assets/base-uVcFFfm4.js",
      "assets/dist-Dhrj-3P3.js",
      "assets/native-BQGkovG3.js",
    ]),
) => i.map((i) => d[i]);
import { i as e } from "./dist-Dhrj-3P3.js";
import { t } from "./preload-helper-BZ1Pz5am.js";
var n;
(function (e) {
  ((e.missingKey = `missingKey`),
    (e.invalidData = `invalidData`),
    (e.osError = `osError`),
    (e.unknownError = `unknownError`),
    (e.missingPrefix = `missingPrefix`));
})((n ||= {}));
var r;
(function (e) {
  ((e[(e.whenUnlocked = 0)] = `whenUnlocked`),
    (e[(e.whenUnlockedThisDeviceOnly = 1)] = `whenUnlockedThisDeviceOnly`),
    (e[(e.afterFirstUnlock = 2)] = `afterFirstUnlock`),
    (e[(e.afterFirstUnlockThisDeviceOnly = 3)] = `afterFirstUnlockThisDeviceOnly`),
    (e[(e.whenPasscodeSetThisDeviceOnly = 4)] = `whenPasscodeSetThisDeviceOnly`));
})((r ||= {}));
var i = class extends Error {
    constructor(e, t) {
      (super(e), (this.name = `StorageError`), (this.code = t));
    }
  },
  a = e(`SecureStorage`, {
    web: async () =>
      new (
        await t(() => import(`./web-B8phCA95.js`), __vite__mapDeps([0, 1, 2]))
      ).SecureStorageWeb(),
    ios: async () =>
      new (
        await t(() => import(`./native-BQGkovG3.js`), __vite__mapDeps([3, 1, 2]))
      ).SecureStorageNative(a),
    android: async () =>
      new (
        await t(() => import(`./native-BQGkovG3.js`), __vite__mapDeps([3, 1, 2]))
      ).SecureStorageNative(a),
  });
export { r as KeychainAccess, a as SecureStorage, i as StorageError, n as StorageErrorType };
