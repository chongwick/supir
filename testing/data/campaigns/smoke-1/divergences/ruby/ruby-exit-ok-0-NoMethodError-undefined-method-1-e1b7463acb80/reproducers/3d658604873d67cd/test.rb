def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
v1 = nil
v2 = Object.new()
v3 = :local_to_utc
v8 = v2.define_singleton_method(v3) do |v5|
    v1 = v5.class()
    v51 = proc do |v52, v53|
        v54 = v52.equal?(v53)
        v55 = __assert(v54)
        next v5
    end
    next v5
end
v9 = :utc_to_local
v13 = v2.define_singleton_method(v9) do |v11|
    next v11
end
v20 = Time.new(2000, 1, 1, 0, 0, 0, v2)
v22 = (v1 == nil)
v23 = (!v22)
v24 = __assert(v23)
v29 = v1.new(2000, 1, 1, 12)
v30 = v29.utc?()
v31 = __assert(v30)
v33 = v29.utc_offset()
v34 = __assert(v33, 0)
v36 = v29.inspect()
v37 = __assert(v36, 23)
