      r, w = IO.pipe
      begin
        r.nonblock?.should == true
        w.nonblock?.should == true
      ensure
        r.close
        w.close
      end
