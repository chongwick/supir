def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
v1 = nil
v2 = false
v22 = Class.new() do
    v4 = :hash
    v8 = define_method(v4) do
        next 1
    end
    v9 = :eql?
    v20 = define_method(v9) do |v11|
        if v2
            v2 = false
            v14 = v1.delete(v11)
            v15 = Object.new()
            v17 = (v1[v15] = 0)
        end
        next true
    end
    next v20
end
v25 = (8..40)
v61 = v25.each() do |v27|
    v1 = Hash.new(capacity: 32)
    v33 = v27.times() do |v31|
        v32 = (v1[v31] = v31)
    end
    v35 = :v
    v34 = v22.new()
    v36 = (v1[v34] = v35)
    v2 = true
    v38 = v22.new()
    v39 = v1[v38]
    v41 = __assert(v39, nil)
    v44 = v1.size()
    v43 = (v27 + 1)
    v45 = __assert(v44, v43)
    v47 = :v
    v46 = v22.new()
    v48 = (v1[v46] = v47)
    v2 = true
    v50 = v22.new()
    v51 = v1.delete(v50)
    v53 = __assert(v51, nil)
    v56 = v1.size()
    v55 = (v27 + 2)
    v57 = __assert(v56, v55)
    v59 = v1.count()
    v58 = v1.size()
    v60 = __assert(v59, v58)
end
