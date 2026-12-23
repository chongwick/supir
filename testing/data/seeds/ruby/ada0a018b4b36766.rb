    omit 'skipped on default GC' if GC.config[:implementation] == 'default'

    assert_kind_of Hash, GC.stat
    assert_kind_of Integer, GC.stat(:count)
    assert_kind_of Hash, GC.stat(process: false)
    assert_kind_of Integer, GC.stat(:count, process: false)
    assert_raise(NotImplementedError) { GC.stat(process: true) }
    assert_raise(NotImplementedError) { GC.stat(:count, process: true) }
    assert_raise(NotImplementedError) { GC.stat({}, process: true) }
