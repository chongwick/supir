    omit 'default GC only' unless GC.config[:implementation] == 'default'

    assert_raise(ArgumentError) { GC.stat(:no_such_key, process: true) }
    assert_raise(ArgumentError) { GC.stat(:"café", process: true) }
