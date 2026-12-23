// Shared storage for the app: a tiny doc().get/set/onSnapshot layer over Firestore.
// The family's data lives under families/<private code>/; firestore.rules accepts only that one code.
import { initializeApp } from 'firebase/app';
import { getFirestore, connectFirestoreEmulator, doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore';

const CODES = { 'permission-denied': 'invalid_argument', 'invalid-argument': 'invalid_argument', 'resource-exhausted': 'quota_exceeded' };
const fail = e => { throw Object.assign(new Error(e.message), { code: CODES[e.code] || e.code }); };
// Data is stored as one JSON string: any word can be a key, and the rules can cap the size.
const wrap = s => ({ exists: s.exists(), data: () => (s.exists() ? JSON.parse(s.data().v) : null), metadata: { fromCache: s.metadata.fromCache } });

window.openCloud = (config, space) => {
  const fs = getFirestore(initializeApp(config));
  if (EMULATOR) connectFirestoreEmulator(fs, '127.0.0.1', 8080);
  const root = 'families/' + space + '/';
  const put = data => ({ v: JSON.stringify(data), at: Date.now() });
  return {
    doc: path => {
      const ref = doc(fs, root + path);
      return {
        get: () => getDoc(ref).then(wrap, fail),
        set: data => setDoc(ref, put(data)).catch(fail),
        onSnapshot: (cb, err) => onSnapshot(ref, { includeMetadataChanges: true }, s => cb(wrap(s)), err),
      };
    },
  };
};
