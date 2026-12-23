    dup_sce = SystemCallError.new("message", 42).dup
    dup_sce.errno.should == 42
