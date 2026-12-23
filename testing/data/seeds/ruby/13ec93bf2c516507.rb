    first_line = File.open(__FILE__, &:gets).encode("utf-32le")
    File.open(__FILE__, encoding: "utf-8:utf-32le") {|f|
      assert_equal first_line, f.readline
      assert_raise(ArgumentError) {f.readline("\0")}
    }
