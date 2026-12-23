    bug4059 = '[ruby-core:33193]'
    result = :ok
    assert_nil("".unpack("i") {|x| result = x}, bug4059)
    assert_equal(:ok, result)
