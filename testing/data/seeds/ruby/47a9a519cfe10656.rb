begin
    omit "compaction not supported" unless GC.respond_to?(:compact)

    GC::Profiler.enable
    GC::Profiler.clear

    objects = 10_000.times.map { Object.new }
    GC.compact
    record = GC::Profiler.raw_data.last

    assert_kind_of Float, record[:GC_COMPACT_WALL_TIME]
    assert_operator record[:GC_COMPACT_WALL_TIME], :>, 0.0
    phase_wall_time = record[:GC_MARK_WALL_TIME] + record[:GC_SWEEP_WALL_TIME] + record[:GC_COMPACT_WALL_TIME]
    assert_operator phase_wall_time, :<=, record[:GC_PAUSE_TIME] + 0.001
    objects.clear
  rescue NotImplementedError
    omit "compaction not supported"
  ensure
    GC::Profiler.disable
    GC::Profiler.clear
end
