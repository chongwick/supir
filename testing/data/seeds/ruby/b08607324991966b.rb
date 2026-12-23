    states = []
    fiber = Fiber.new do
      states << :fiber
      this = Fiber.current
      this.should.instance_of?(Fiber)
      this.should == fiber
      this.alive?.should == true
    end

    fiber2 = Fiber.new do
      states << :fiber2
      fiber.transfer
      flunk
    end

    fiber3 = Fiber.new do
      states << :fiber3
      fiber2.transfer
      states << :fiber3_terminated
    end

    fiber3.resume

    states.should == [:fiber3, :fiber2, :fiber, :fiber3_terminated]
