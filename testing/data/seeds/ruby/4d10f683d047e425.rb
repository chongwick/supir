    f = Fiber.new(storage: {life: 42}) do
      Fiber.yield Fiber.new { Fiber[:life] = 43; Fiber[:life] }.resume
      Fiber[:life]
    end
    f.resume.should == 43 # Value of the inner fiber
    f.resume.should == 42 # Value of the outer fiber
