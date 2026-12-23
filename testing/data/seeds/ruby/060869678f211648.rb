    re = Regexp.new("d()*+|a*a*bc", timeout: 0.02)
    assert_raise(Regexp::TimeoutError) do
      re === "b" + "a" * 1000
    end
