var resolved = Promise.resolve();

assertTrue((async() => resolved)() !== resolved);
