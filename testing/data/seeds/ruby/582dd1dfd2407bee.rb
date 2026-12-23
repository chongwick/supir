    fiber = Fiber.new(storage: {life: 42}) do
      Fiber.new { Fiber.current.storage }.resume
    end
    fiber.resume.should == {life: 42}
