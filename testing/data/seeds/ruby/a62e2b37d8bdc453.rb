    -> {
      $" = []
    }.should.raise(NameError, '$" is a read-only variable')

    -> {
      $LOADED_FEATURES = []
    }.should.raise(NameError, '$LOADED_FEATURES is a read-only variable')
