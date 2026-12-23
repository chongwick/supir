      File.open(__FILE__) do |f|
        f.nonblock = true
        f.nonblock?.should == true
        f.nonblock = false
        f.nonblock?.should == false
      end
