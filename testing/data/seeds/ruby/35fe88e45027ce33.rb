    fmt = "a" + " " * 1_000_000
    o = Object.new
    o.define_singleton_method(:to_str) do
      fmt.clear
      "A"
    end
    assert_raise_with_message(RuntimeError, /format string modified/) do
      [o].pack(fmt)
    end
