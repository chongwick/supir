    enum = loop
    enum.instance_of?(Enumerator).should == true
    cnt = 0
    enum.each do |*args|
      raise "Args should be empty #{args.inspect}" unless args.empty?
      cnt += 1
      break cnt if cnt >= 42
    end.should == 42
