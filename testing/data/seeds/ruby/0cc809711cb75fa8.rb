    fiber = Fiber.new(storage: {life: 42}) do
      Fiber.current.storage = nil
      Fiber[:x] = 10
      Fiber.current.storage
    end
    fiber.resume.should == {x: 10}
