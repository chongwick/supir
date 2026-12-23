    omit 'default GC only' unless GC.config[:implementation] == 'default'

    assert_raise(ArgumentError) { GC.stat(:count, :time, process: true) }
