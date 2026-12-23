    f = Fiber.new(storage: {life: 42}) do
      Fiber.new { Fiber[:life] }.resume
    end
    f.resume.should == 42
