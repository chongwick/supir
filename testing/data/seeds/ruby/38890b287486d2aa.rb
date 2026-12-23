    alias $predefined_spec_ampersand $&
    -> {
      $predefined_spec_ampersand = ""
    }.should.raise(NameError, '$predefined_spec_ampersand is a read-only variable')
