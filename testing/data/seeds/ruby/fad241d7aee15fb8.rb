    assert_valid_syntax("# coding: binary\n" '/ #{"\xcd"}/sn', parser: :*)
    assert_syntax_error("# coding: binary\n" '/ #{"\xcd"}/ns', /differs from source encoding/, parser: :*)
