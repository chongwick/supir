    a = 1
    proc { |a| binding.local_variables }.call(2).should == [:a]
