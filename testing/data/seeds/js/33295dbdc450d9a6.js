const { getExtrasBindingObject } = d8;
const {
  getContinuationPreservedEmbedderData: getCPED,
  setContinuationPreservedEmbedderData: setCPED
} = getExtrasBindingObject();

const S = { id: 'SENTINEL' };
let p1 = 'NOT_RUN', p2 = 'NOT_RUN', p3 = 'NOT_RUN', p4 = 'NOT_RUN';

setCPED(S);
__native_EnqueueMicrotask(() => {
  throw {
    toString() {
      p2 = getCPED();
      __native_EnqueueMicrotask(() => {
        p3 = getCPED();
        __native_EnqueueMicrotask(() => { p4 = getCPED(); });
      });
      return 'x';
    }
  };
});
setCPED(undefined);
__native_EnqueueMicrotask(() => { p1 = getCPED(); });

__native_PerformMicrotaskCheckpoint();
__native_PerformMicrotaskCheckpoint();
__native_PerformMicrotaskCheckpoint();

assertEquals(undefined, p1);
assertEquals(undefined, p2);
assertEquals(undefined, p3);
assertEquals(undefined, p4);
