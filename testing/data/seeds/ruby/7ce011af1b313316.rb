    (2..16).each do |base|
      "010__1".to_i(base).should == base;
    end
