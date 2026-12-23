    bind = binding.freeze
    bind.frozen?.should == true
    bind.dup.frozen?.should == false
