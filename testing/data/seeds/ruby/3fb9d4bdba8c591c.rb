    s = eval 'eval "#{proc do; 1; end.call}"'
    s.should == 1
