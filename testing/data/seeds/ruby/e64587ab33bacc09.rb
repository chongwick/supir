    assert_raise(IOError) { IO.allocate.print "" }
    assert_raise(IOError) { IO.allocate.external_encoding }
    assert_raise(IOError) { IO.allocate.internal_encoding }
    assert_raise(IOError) { IO.allocate.reopen(__FILE__) }
    assert_raise(IOError) { IO.allocate.reopen(IO::NULL) }
