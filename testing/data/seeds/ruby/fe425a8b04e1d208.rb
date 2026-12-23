      seen = nil
      Fiber.new(blocking: false) do
        Fiber.new(blocking: true) { seen = Fiber.current_scheduler }.resume
      end.resume
      seen.should == nil
