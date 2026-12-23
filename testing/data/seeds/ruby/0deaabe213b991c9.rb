    GC.stat(:total_allocated_objects).should.is_a?(Integer)
    GC.stat[:total_allocated_objects].should.is_a?(Integer)
