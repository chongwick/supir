      obj = Object.new
      /(?<test>[A-Z]+.*)/ =~ "TEST123"
      -> { Regexp.last_match(obj) }.should.raise(TypeError)
