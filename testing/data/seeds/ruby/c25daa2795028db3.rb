    assert_raise(ArgumentError) do
      Hash.new(0) { }
    end
