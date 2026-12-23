    r1 = /\xa4\xa2/e
    r2 = /#{r1}/
    assert_include(r2.source, r1.source)
