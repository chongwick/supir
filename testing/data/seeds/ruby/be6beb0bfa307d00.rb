    assert_valid_syntax('cmd 1, 2 do end.m() { blk_body }', parser: :*)
    assert_valid_syntax('build 10 do end.transform () {}', parser: :*)
    assert_valid_syntax('build 10 do end.transform (1) {}', parser: :*)
