    mod = Module.new do; end
    submod = Module.new do; end
    klass = Class.new do; end
    klass.include(mod)
    mod.prepend(submod)
    klass.include(mod)

    klass.ancestors.take(4).should == [klass, submod, mod, Object]
