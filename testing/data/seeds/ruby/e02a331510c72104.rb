    p1 = proc {}
    p2 = p1.dup

    assert_equal p1.hash, p2.hash

    # ifunc backed proc
    p1 = {}.to_proc
    p2 = p1.dup

    assert_equal p1.hash, p2.hash

    # symbol backed proc
    p1 = :hello.to_proc
    p2 = :hello.to_proc

    assert_equal p1.hash, p2.hash
