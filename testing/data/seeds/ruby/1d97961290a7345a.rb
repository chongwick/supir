    -> {
      $? = nil
    }.should.raise(NameError, '$? is a read-only variable')
