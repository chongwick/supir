      Encoding.default_internal = nil
      str = "あ"
      str.encode(invalid: :replace).should_not.equal?(str)
