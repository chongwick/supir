    assert_raise(ArgumentError) do
      b = proc{}
      lambda(&b)
    end
