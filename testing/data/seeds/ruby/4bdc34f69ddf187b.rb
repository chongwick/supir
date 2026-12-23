      sleeper = Fiber.new(blocking: true) do
        sleep(0.01)
      end
      sleeper.resume
      Fiber.scheduler.events.should == []
