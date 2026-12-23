      File.open(__FILE__) do |f|
        f.nonblock?.should == false
      end
