def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
class N
    def to_int()
        v4 = sleep(0.001)
        return 3
    end
end
v8 = 8.times()
v23 = v8.map() do
    v21 = Ractor.new() do
        v19 = 50.times() do
            v31 = GC::Profiler.enable()
            v32 = GC.start()
            v33 = GC::Profiler.raw_data()
            v34 = __assert(v33)
        end
        next v19
    end
    next v21
end
v28 = v23.each() do |v25|
    v26 = v25.join()
    next v26
end
v29 = :ok
