      /(?<test>[A-Z]+.*)/ =~ "TEST123"
      -> { Regexp.last_match(:missing) }.should.raise(IndexError)
