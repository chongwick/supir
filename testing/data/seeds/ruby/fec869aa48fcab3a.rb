    assert_raise_with_message(TypeError, /\bQueue.* not initialized/) {
      Queue.allocate.push(nil)
    }
