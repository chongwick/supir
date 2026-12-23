    assert_raise(ArgumentError) {
      File.fnmatch("a\0z", "a")
    }
