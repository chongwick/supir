begin
    GC.config(full_mark: false)

    major_count = GC.stat[:major_gc_count]
    GC.start(global: false)

    assert_operator(major_count, :<, GC.stat[:major_gc_count])
  ensure
    GC.config(full_mark: true)
    GC.start
end
