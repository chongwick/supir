    e = Enumerator.new { |y|
      y << 1
      y << 2
      :stopped
    }
    loop { e.next }.should == :stopped
