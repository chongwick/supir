      sleeper = Fiber.new(blocking: false) do
        sleep(0.01)
      end
      sleeper.resume
      Fiber.scheduler.events.should == [{ event: :kernel_sleep, fiber: sleeper, args: [0.01] }]
