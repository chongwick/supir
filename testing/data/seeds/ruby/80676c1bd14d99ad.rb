    omit 'default GC only' unless GC.config[:implementation] == 'default'

    stat = GC.stat(process: true)
    assert_equal stat[:minor_gc_count] + stat[:major_gc_count] + stat[:global_gc_count], stat[:count]
