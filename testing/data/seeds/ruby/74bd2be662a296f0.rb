    finish = Class.new StopIteration
    loop do
      raise finish
    end
    42.should == 42
