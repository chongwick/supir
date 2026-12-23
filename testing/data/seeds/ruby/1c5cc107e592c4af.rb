        fiber = Fiber.new(blocking: true) { Fiber.blocking? }
        blocking = fiber.resume

        blocking.should == 1
