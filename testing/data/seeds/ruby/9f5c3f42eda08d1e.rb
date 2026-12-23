      f = proc { |x| x * x }
      g = -> x { x + x }

      (f >> g).is_a?(Proc).should == true
      (f >> g).should_not.lambda?
