    parent = Class.new()
    subclass = Class.new(parent)
    subclass.class_variable_set(:@@cvar_overtaken, :subclass)
    parent.class_variable_set(:@@cvar_overtaken, :parent)

    -> {
      subclass.class_variable_get(:@@cvar_overtaken)
    }.should.raise(RuntimeError, /class variable @@cvar_overtaken of .+ is overtaken by .+/)

    parent.class_variable_get(:@@cvar_overtaken).should == :parent
