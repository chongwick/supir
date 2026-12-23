    count = GC.stat(:major_gc_count)
    GC.start
    GC.stat(:major_gc_count).should > count
