    mod = Module.new
    def mod.hello
    end
    mod.dup.methods(false).should == [:hello]
