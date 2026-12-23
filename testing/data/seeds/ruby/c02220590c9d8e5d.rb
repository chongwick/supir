    Fiber.new(storage: {life: 42}) {
      Fiber[:life] = nil
      Fiber.current.storage
    }.resume.should == {}
