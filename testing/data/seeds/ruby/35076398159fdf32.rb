    assert_raise(SyntaxError){eval("break if false")}
    assert_raise(SyntaxError){eval("next if false")}
    assert_raise(SyntaxError){eval("redo if false")}
