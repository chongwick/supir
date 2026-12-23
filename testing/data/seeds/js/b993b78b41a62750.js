var done = false;

async function f() {
    try {
        for await ([a] of {}) {
            UNREACHABLE();
        }
        UNREACHABLE();
    } catch (e) {
        assertEquals(e.message, "{} is not async iterable");
        done = true;
    }
}

f();
assertTrue(done);
