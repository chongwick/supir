    omit 'default GC only' unless GC.config[:implementation] == 'default'

    assert_raise(FrozenError) { GC.stat({ sentinel: 1 }.freeze, process: true) }
