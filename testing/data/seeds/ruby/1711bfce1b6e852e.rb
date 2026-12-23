    -> {
      $: = []
    }.should.raise(NameError, '$: is a read-only variable')

    -> {
      $LOAD_PATH = []
    }.should.raise(NameError, '$LOAD_PATH is a read-only variable')

    -> {
      $-I = []
    }.should.raise(NameError, '$-I is a read-only variable')
