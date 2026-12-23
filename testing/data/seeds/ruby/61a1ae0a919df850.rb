    GC.stat(:heap_free_slots).should.is_a?(Integer)
    GC.stat[:heap_free_slots].should.is_a?(Integer)
