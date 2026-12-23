    assert_raise(ArgumentError, "comparison of String with 0 failed") do
      1.0.step(2.0, "0.5") {}
    end
    assert_raise(TypeError) do
      1.0.step(2.0, nil) {}
    end
