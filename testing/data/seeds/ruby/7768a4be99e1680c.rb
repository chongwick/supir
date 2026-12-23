      fiber = Fiber.new(blocking: false) do
        Fiber.blocking do |f|
          f.blocking? ? :blocking : :non_blocking
        end
      end

      blocking = fiber.resume
      blocking.should == :blocking
