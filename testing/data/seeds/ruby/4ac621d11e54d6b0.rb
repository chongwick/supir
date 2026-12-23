      (1..10).step.inspect.should == "((1..10).step)"
      (1..10).step(3).inspect.should == "((1..10).step(3))"

      (1...10).step.inspect.should == "((1...10).step)"
      (1...10).step(3).inspect.should == "((1...10).step(3))"
