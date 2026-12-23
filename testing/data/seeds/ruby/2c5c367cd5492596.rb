    assert_equal 1, 1.dup
    assert_equal true, true.dup
    assert_equal nil, nil.dup
    assert_equal false, false.dup
    x = :x; assert_equal x, x.dup
    x = "bug13145".intern; assert_equal x, x.dup
    x = 1 << 64; assert_equal x, x.dup
    x = 1.72723e-77; assert_equal x, x.dup

    assert_raise(TypeError) do
      Object.new.instance_eval { initialize_copy(1) }
    end
