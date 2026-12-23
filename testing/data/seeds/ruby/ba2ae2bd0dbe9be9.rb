      a = Object.new
      b = Object.new
      a.send(:!=, b).should == true
