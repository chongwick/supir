    mod = Module.new
    mod.const_set("ἍBB", 1)

    eval("mod::ἍBB").should == 1
