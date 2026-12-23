    -> {
      "hola".instance_eval("1 + 1", "some file", 0, "bogus")
    }.should.raise(ArgumentError, "wrong number of arguments (given 4, expected 1..3)")
