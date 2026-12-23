    assert_raise(RuntimeError) do
      eval('raise("recv")::C = raise(ArgumentError, "bar")')
    end

    assert_raise(RuntimeError) do
      eval('m = 1; m::C = raise("bar")')
    end
