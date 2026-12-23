      Fiber.scheduler.should == nil

      -> {
        Fiber.schedule { }
      }.should.raise(RuntimeError)
