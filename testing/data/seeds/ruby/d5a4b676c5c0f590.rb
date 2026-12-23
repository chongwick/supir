    s = "\u3042" * 1000
    assert_raise_with_message(RuntimeError, /string modified/) do
      s.encode("US-ASCII",
        fallback: proc {|x|
          s.clear
          "?"
        })
    end
