let __v_1;
let __v_2 = {};
try {
    while(true) {
        try {
            __v_1 = 1;
        } catch(e) {
            break;
        } finally {
            with({}) throw Error();
        }
    };
} catch(e) {}
for (let i = 0; i < 4000; i++) {
    __v_2.a = 1;
}
