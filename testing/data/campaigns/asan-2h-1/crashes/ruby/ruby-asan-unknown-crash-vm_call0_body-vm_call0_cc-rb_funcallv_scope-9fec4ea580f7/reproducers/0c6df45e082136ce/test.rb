def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
v31 = "\xF0\x9F\x98".b
v36 = proc do |v37, v38|
    v40 = v31.dup()
    v41 = v40.force_encoding(v37)
    v42 = File.dirname(v41)
    v39 = v38.force_encoding(v37)
    v43 = __assert(v42, v39)
end
v1 = "\xF0\x9F\x98".b
v52 = Ractor.new() do
    v81 = "\xF0\x9F\x98".b
    v86 = v81.dup()
    v83 = nil
    v87 = v86.force_encoding(v83)
    v88 = File.dirname(v87)
    v84 = nil
    v85 = v84.force_encoding(v83)
    v89 = __assert(v88, v85)
    v50 = Ractor.receive()
    next v50
end
v54 = proc do
    v60 = Ractor.new(v52) do |v56|
        v57 = Ractor::Port.new()
        v58 = v56.monitor(v57)
        next v58
    end
    v61 = v60.value()
    v62 = GC.start()
end
v19 = "\xDF".b.dup()
v20 = Encoding::UTF_8
v21 = v19.force_encoding(v20)
v7 = ["cp932", "\x95\\".b]
v8 = [v21, v7]
v17 = v8.each() do |v10, v11|
    v13 = v1.dup()
    v14 = v13.force_encoding(v10)
    v15 = File.dirname(v14)
    v12 = v11.force_encoding(v10)
    v16 = __assert(v15, v12)
end
