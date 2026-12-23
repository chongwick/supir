    fiber = Fiber.new do
      this = Fiber.current
      this.should.instance_of?(Fiber)
      this.should == fiber
      this.alive?.should == true
    end
    fiber.resume
