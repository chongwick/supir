    alias $predefined_spec_plus $+
    -> {
      $predefined_spec_plus = ""
    }.should.raise(NameError, '$predefined_spec_plus is a read-only variable')
