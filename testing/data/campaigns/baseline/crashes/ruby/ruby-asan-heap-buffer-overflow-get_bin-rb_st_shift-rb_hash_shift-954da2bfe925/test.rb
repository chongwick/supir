def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
v1 = nil
v2 = v1
v22 = Class.new() do
    v4 = :hash
    v8 = define_method(v4) do
        next 1
    end
    v9 = :eql?
    v20 = define_method(v9) do |v11|
        if v1
            v15 = nil
            v14 = [v1, nil]
            v15, v1 = *v14
            v17 = v2.delete(v15)
        end
        next false
    end
    next v20
end
v25 = (0..40)
v62 = v25.each() do |v27|
    v2 = {}
    v32 = nil
    v33 = nil
    v29 = v22.new()
    v30 = v22.new()
    v31 = [v29, v30]
    v32, v33 = *v31
    v35 = :b
    v36 = (v2[v33] = v35)
    v37 = :a
    v38 = (v2[v32] = v37)
    v42 = v27.times() do |v40|
        v41 = (v2[v40] = v40)
    end
    v43 = v2.delete(v33)
    v44 = :b
    v45 = (v2[v33] = v44)
    v46 = v2.keys()
    v1 = v32
    v49 = nil
    v48 = v2.shift()
    v49, _ = *v48
    v51 = (!v1)
    if v51
        v53 = v46.delete(v32)
    end
    v1 = nil
    v55 = v46.first()
    v56 = v49.equal?(v55)
    v57 = __assert(v56)
    v60 = v2.keys()
    v59 = v46.drop(1)
    v61 = __assert(v60, v59)
end
