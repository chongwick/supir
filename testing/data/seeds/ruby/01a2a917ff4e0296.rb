    rescue_executed = false

    fiber = Fiber.new do
      while true; Fiber.yield; end
    rescue Exception
      rescue_executed = true
    end

    fiber.resume
    fiber.kill
    rescue_executed.should == false
