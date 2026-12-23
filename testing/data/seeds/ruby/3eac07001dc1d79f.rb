    omit 'default GC only' unless GC.config[:implementation] == 'default'

    assert_raise(TypeError) { GC.stat(0, process: true) }
    assert_raise(TypeError) { GC.stat("count", process: true) }
