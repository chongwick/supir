    assert_raise(UncaughtThrowError){
      Fiber.new do
        throw :a
      end.resume
    }
