    alias $predefined_spec_backquote $`
    -> {
      $predefined_spec_backquote = ""
    }.should.raise(NameError, '$predefined_spec_backquote is a read-only variable')
