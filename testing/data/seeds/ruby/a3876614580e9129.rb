      str = "hello".freeze
      -> { str.append_as_bytes("\xE2\x82") }.should.raise(FrozenError)
