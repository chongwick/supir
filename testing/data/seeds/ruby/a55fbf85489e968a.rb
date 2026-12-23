    states = []
    runner = Fiber.new do
      Fiber.new { Fiber.current.kill; states << :unreachable }.transfer
      states << :runner_resumed
    end

    runner.resume
    states.should == [:runner_resumed]
