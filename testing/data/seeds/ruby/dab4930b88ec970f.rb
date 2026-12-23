      text = "testing \u{e5 e1 e2 e4 e3 101 3042}"
      ENV["test"] = text
      assert_equal text, ENV["test"]
