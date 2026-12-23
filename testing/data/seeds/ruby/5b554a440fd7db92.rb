    re = Regexp.new("^(a*)x$", timeout: 0.001)

    assert_raise(Regexp::TimeoutError) do
      re =~ "a" * 1000000 + "x"
    end
