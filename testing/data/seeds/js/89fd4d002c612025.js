function __f_11(__v_29, __v_30, __v_31) {
    return __v_29.indexOf(__v_30, __v_31);
}
for (var __v_23 = 0; __v_23 < 2e5; ++__v_23) {
    var __v_24 = [];
    assertEquals(-1, __f_11(__v_24, 'abcd', 0));
}
