assertEquals(undefined, Reflect.get(new Error(), 'stack', false));
assertEquals(undefined, Reflect.get(new Error(), 'stack', null));
assertEquals(undefined, Reflect.get(new Error(), 'stack', undefined));
