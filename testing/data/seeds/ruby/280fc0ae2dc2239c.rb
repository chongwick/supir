    -> {
      $FILENAME = "-"
    }.should.raise(NameError, '$FILENAME is a read-only variable')
