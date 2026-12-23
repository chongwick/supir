for (let i = 0; i < 5; i++) {
    const str = String.fromCharCode(849206214, 0, 0);
    gc();
    externalizeString(str);
    const shared = __native_ShareObject(str);
    const dummy = "a";
    dummy[shared] = "foo";
}
