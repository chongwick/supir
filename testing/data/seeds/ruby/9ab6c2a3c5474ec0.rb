    b = proc { :foo }
    assert_equal(:foo, b.to_proc.call)
