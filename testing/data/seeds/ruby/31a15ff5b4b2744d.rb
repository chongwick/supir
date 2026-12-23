    (2..16).each do |base|
      "0_0_010".to_i(base).should == base;
    end
