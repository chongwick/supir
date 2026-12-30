def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
v1 = nil
v2 = ""
v19 = Class.new() do
    v4 = :hash
    v8 = define_method(v4) do
        next 1
    end
    v9 = :eql?
    v17 = define_method(v9) do |v11|
        if v2
            v2 = false
            v14 = v1.reset()
        end
        next false
    end
    next v17
end
v22 = (0..40)
v41 = v22.each() do |v24|
    v26 = (0...v24)
    v1 = Set.new(v26)
    v28 = v19.new()
    v29 = (v1 << v28)
    v30 = v19.new()
    v31 = (v29 << v30)
    v2 = true
    v33 = v19.new()
    v34 = v1.include?(v33)
    v35 = (!v34)
    v36 = __assert(v35)
    v39 = v1.size()
    v38 = (v24 + 2)
    v40 = __assert(v39, v38)
end
