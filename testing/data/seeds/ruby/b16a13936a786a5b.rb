    assert_raise_with_message(TypeError, /\bSizedQueue.* not initialized/) {
      SizedQueue.allocate.push(nil)
    }
