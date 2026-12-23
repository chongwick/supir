      a = Object.new
      a.send(:!=, a).should == false
