    fiber = Fiber.new(storage: {life: 42}) do
      Fiber.current.storage = {life: 43}
      Fiber.current.storage
    end
    fiber.resume.should == {life: 43}
