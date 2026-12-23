function assert(condition, message)
{
    if (!condition)
        throw new Error(message);
}

const registrationCount = 8;
const registry = new FinalizationRegistry(() => { });

(function () {
    let token = {};
    (function () {
        for (let i = 0; i < registrationCount; ++i)
            registry.register({}, "holdings-" + i, token);
    })();
    // The targets die while the token is still live, so the registrations move into the bucket keyed
    // by the token. The cleanup callback is only scheduled, so they stay pending.
    gc();
    assert(finalizationRegistryDeadCount(registry) === registrationCount, "targets should be dead but their holdings still pending");
})();

// The token is unreachable now, so its bucket has to be pruned.
gc();
assert(finalizationRegistryDeadCount(registry) === registrationCount, "holdings should outlive their unregister token");

for (let i = 0; i < 10000; ++i)
    assert(!registry.unregister({}), "unregister() matched an object that was never used as a token");

assert(finalizationRegistryDeadCount(registry) === registrationCount, "pending holdings should not have been dropped");
