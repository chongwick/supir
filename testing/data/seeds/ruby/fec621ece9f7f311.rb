    assert_valid_syntax('while -> do tap do end end; break; end', parser: :*)
    assert_valid_syntax('until -> do tap do end end do end', parser: :*)
    assert_valid_syntax('for x in -> do tap do end end do end', parser: :*)
    assert_valid_syntax('while -> a = -> do tap do end end do end; break; end', parser: :*)
