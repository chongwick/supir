    -> {
      eval %{<<"HERE\n"\nraises syntax error\nHERE}
    }.should.raise(SyntaxError)
