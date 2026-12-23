        thread = Thread.new do
          fiber = Fiber.new(blocking: true) { Fiber.current.blocking? }
          blocking = fiber.resume

          blocking.should == true
        end

        thread.join
