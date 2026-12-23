    fiber = Fiber.new(storage: {life: 42}) do
      Thread.new { Fiber.current.storage }.value
    end
    fiber.resume.should == {life: 42}
