    assert_raise(TypeError) {
      Queue.new.freeze
    }
    assert_raise(TypeError) {
      SizedQueue.new(5).freeze
    }
