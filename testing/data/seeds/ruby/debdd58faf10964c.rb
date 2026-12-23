    a = b = 1
    obj = Object.new
    def obj.yield_in_block = Ractor.shareable_proc { proc { yield } }
    def obj.write_and_yield(x) = Ractor.shareable_proc { [1].each { x = yield } }
    accesses = "can not make a Proc shareable because it accesses outer variables"

    assert_raise_with_message(Ractor::IsolationError, "#{accesses} (a).") { Ractor.shareable_proc { proc { a = 2 } } }
    assert_raise_with_message(Ractor::IsolationError, "#{accesses} (a).") { Ractor.shareable_proc { b; proc { proc { a += 1 } } } }
    assert_raise_with_message(Ractor::IsolationError, "#{accesses} (a).") { Ractor.shareable_proc { begin; raise; rescue; a = 2; end } }
    assert_raise_with_message(Ractor::IsolationError, "#{accesses} (a).") { Ractor.shareable_proc { begin; ensure; a = 2; end } }
    assert_raise_with_message(Ractor::IsolationError, "can not make a Proc shareable because it uses 'yield'.") { obj.yield_in_block {} }
    assert_raise_with_message(Ractor::IsolationError, "#{accesses} (x) and uses 'yield'.") { obj.write_and_yield(1) {} }
