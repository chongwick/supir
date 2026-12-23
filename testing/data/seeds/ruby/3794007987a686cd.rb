    Fiber.new do
      raise "hi"
    rescue
      Fiber.yield
    end.resume

    $!.should == nil
