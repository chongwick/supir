    states = []
    runner = Fiber.new do
      Fiber.new { states << :target_end }.transfer
      states << :runner_resumed
    end

    runner.resume
    states.should == [:target_end, :runner_resumed]
