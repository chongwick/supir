    re = /(?!(?:[^#]+?){3,}\0c?.)/n
    assert_equal(0, "ab\0c!" =~ re)
    assert_equal(6, "\0" * 10 =~ re)
    assert_equal(36, "\0" * 40 =~ re)
