    fiber = Fiber.new do
      begin
        raise "an error in a Fiber"
      rescue
        Fiber.yield :first
      end

      :second
    end

    fiber.resume.should == :first
    fiber.resume.should == :second
