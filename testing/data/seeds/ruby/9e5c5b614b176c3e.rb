      th = Thread.new {}
      th.join
      th.fetch(:cat) { true }.should == true
