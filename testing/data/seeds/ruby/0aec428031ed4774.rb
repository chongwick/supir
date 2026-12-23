    omit 'default GC only' unless GC.config[:implementation] == 'default'

    stat = GC.stat(process: true)
    assert_include 0..1, stat[:time] - (stat[:marking_time] + stat[:sweeping_time])
