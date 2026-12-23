    alias $predefined_spec_single_quote $'
    -> {
      $predefined_spec_single_quote = ""
    }.should.raise(NameError, '$predefined_spec_single_quote is a read-only variable')
