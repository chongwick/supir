    a = Module.new
    Class.new { include a }
    Module.new { include a }
    GC.start
    descendants = a.descendants
    assert_not_include(descendants, a)
    # the anonymous descendants above may or may not have been collected
    # already; what must hold is that no dead object is returned
    descendants.each {|m| assert_kind_of(Module, m)}
