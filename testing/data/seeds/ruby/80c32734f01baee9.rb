    other = nil
    fiber = Fiber.new do
      other.transfer
      Fiber.yield :yielded
      :done
    end
    other = Fiber.new { fiber.transfer }

    fiber.resume.should == :yielded
    fiber.resume.should == :done
