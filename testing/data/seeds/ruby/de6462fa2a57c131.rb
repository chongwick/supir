    ary = [Object.new]
    fmt = "c" * 0x20000
    class << ary[0]; self end.send(:define_method, :to_int) {
      fmt.replace ""
      1
    }
    e = assert_raise(RuntimeError) { ary.pack(fmt) }
    assert_equal "format string modified", e.message
