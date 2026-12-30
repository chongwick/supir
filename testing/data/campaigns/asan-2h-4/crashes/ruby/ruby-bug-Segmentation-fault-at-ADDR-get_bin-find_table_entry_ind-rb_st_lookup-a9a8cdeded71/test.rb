def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
v1 = nil
v2 = nil
v22 = Class.new() do
    v4 = :hash
    v8 = define_method(v4) do
        next 1
    end
    v9 = :eql?
    v20 = define_method(v9) do |v11|
        if v2
            v15 = nil
            v14 = [v2, nil]
            v15, v2 = *v14
            v17 = v15.call()
        end
        next false
    end
    next v20
end
v23 = ->() do
    v24 = v1.rehash()
    return v24
end
v26 = ->() do
    v27 = v1.compare_by_identity()
    return v27
end
if v2
    v74 = nil
    v73 = [v2, nil]
    v74, v2 = *v73
    v76 = v74.call()
end
v29 = [v23, v26]
v59 = v29.each() do |v31|
    v34 = (0..40)
    v58 = v34.each() do |v36|
        v1 = Hash.new(capacity: 16)
        v42 = v36.times() do |v40|
            v41 = (v1[v40] = v40)
            begin
                v120 = 1
                v124 = Ractor.new() do
                    v120 = 2
                    next v120
                end
            rescue StandardError => v126
                v127 = v126.class()
            end
        end
        v43 = v22.new()
        v45 = (v1[v43] = 0)
        v46 = v22.new()
        v48 = (v1[v46] = 0)
        v2 = v31
        v50 = v22.new()
        v51 = v1[v50]
        v53 = __assert(v51, nil)
        v56 = v1.size()
        v55 = (v36 + 2)
        v57 = __assert(v56, v55)
    end
end
