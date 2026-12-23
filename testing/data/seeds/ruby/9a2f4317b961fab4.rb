    parent = Fiber.new do
      child = Fiber.new do
        parent.kill
        parent.alive?.should == true
      end

      child.resume
    end

    parent.resume
    parent.alive?.should == false
