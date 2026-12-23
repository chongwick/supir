    prefix = "x" * 1_000
    fmt = prefix + "%s"
    obj = Object.new
    obj.define_singleton_method(:to_s) do
      fmt[0, 5] = ""
      "y"
    end

    assert_equal(prefix + "y", fmt % [obj])
    assert_equal(prefix[5..] + "%s", fmt)

    fmt << "z" * 10
    assert_equal(prefix[5..] + "%s" + "z" * 10, fmt)
