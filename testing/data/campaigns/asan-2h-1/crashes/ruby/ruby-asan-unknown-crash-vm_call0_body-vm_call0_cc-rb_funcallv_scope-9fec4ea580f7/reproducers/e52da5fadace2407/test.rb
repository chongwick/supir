def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
def __regex(source, flags)
    options = (flags.include?("i") ? 1 : 0) | (flags.include?("x") ? 2 : 0) | (flags.include?("m") ? 4 : 0)
    Regexp.new(source, options)
rescue RegexpError, ArgumentError
    Regexp.new(Regexp.escape(source))
end
def __clean(name)
    clean = name.to_s.scrub("_").tr("^A-Za-z0-9_", "_")
    clean.empty? || clean.match?(/\A[0-9]/) ? "_#{clean}" : clean
end
def __prop_set(object, name, value)
    if Hash === object || (Array === object && Integer === name)
        object[name] = value
    elsif object.respond_to?("#{name}=")
        object.public_send("#{name}=", value)
    elsif !object.frozen?
        object.instance_variable_set(:"@#{__clean(name)}", value)
    end
    value
end
v1 = Warning
v2 = :experimental
v4 = (v1[v2] = false)
v7 = __prop_set((-Float::INFINITY), "measure_total_time", true)
v9 = 4.times()
v41 = v9.map() do |v11|
    v39 = Ractor.new(v11) do |v13|
        v14 = Ractor.receive()
        v26 = 20.times() do |v17|
            v24 = Array.new(10000) do |v20|
                v104 = "\u{e9}".dup()
                v110 = __regex("(?<a>.)(.)(?<b>\\d+)(\\d)", "")
                v112 = v110.match("T\u{f1}X1138.")
                v114 = v112.end("a")
                v116 = __assert(v114, 2)
                v106 = v104.force_encoding(v116)
                v108 = "\u{e9}".encode("utf-16le")
                v109 = (v106 != v108)
                v21 = "#{v109}:#{v17}:#{v20}"
                v22 = v21.reverse()
                next v22
            end
            v25 = v24.sort!()
        end
        v28 = GC.start(full_mark: false)
        v29 = :ractor
        v30 = "worker-#{v13}"
        v31 = :marking_time_ms
        v33 = GC.stat("good")
        v34 = :sweeping_time_ms
        v35 = :sweeping_time
        v36 = GC.stat(v35)
        v37 = { v29 => v30, v31 => v33, v34 => v36 }
        next v37
    end
    next v39
end
v46 = v41.each() do |v43|
    v44 = :start
    v45 = v43.send(v44)
end
v51 = v41.each() do |v48|
    v49 = v48.value()
    puts(v49)
end
v52 = :ractor
v54 = :marking_time_ms
v55 = :marking_time
v56 = GC.stat(v55)
v57 = :sweeping_time_ms
v58 = :sweeping_time
v59 = GC.stat(v58)
v60 = { v52 => "main", v54 => v56, v57 => v59 }
puts(v60)
puts("process-wide GC statistics:")
v65 = GC.stat(process: true)
puts(v65)
v67 = :marking_time
v69 = GC.stat(v67, process: true)
v70 = "process marking time (ms): #{v69}"
puts(v70)
v72 = :sweeping_time
v74 = GC.stat(v72, process: true)
v75 = "process sweeping time (ms): #{v74}"
puts(v75)
