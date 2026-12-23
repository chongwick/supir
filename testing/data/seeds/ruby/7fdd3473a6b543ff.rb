    assert_raise(LocalJumpError){
      Fiber.new do
        return
      end.resume
    }
