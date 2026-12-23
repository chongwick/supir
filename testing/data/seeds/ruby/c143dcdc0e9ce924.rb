    bind = binding.freeze
    bind.frozen?.should == true
    bind.clone.frozen?.should == true
