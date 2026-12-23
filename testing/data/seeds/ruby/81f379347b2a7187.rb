    -> {
      eval("class singleton_class::A; @@doesnt_exist end", binding, __FILE__, __LINE__)
    }.should.raise(NameError) { |e| e.name.should == :@@doesnt_exist }
