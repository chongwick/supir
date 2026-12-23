    storage = {life: 42}
    fiber = Fiber.new(storage: storage) { Fiber.current.storage }
    fiber.resume.should == storage
