def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
v1 = nil
v2 = false
v26 = Class.new() do
    v4 = :hash
    v8 = define_method(v4) do
        next 1
    end
    v9 = :eql?
    v24 = define_method(v9) do |v11|
        v12 = self
        v13 = self.class()
        v14 = v11.instance_of?(v13)
        v15 = (!v14)
        if v15
            return false
        end
        if v2
            v2 = false
            v21 = v1.delete(v11)
        end
        next true
    end
    next v24
end
v29 = (0..40)
v57 = v29.each() do |v31|
    v1 = {}
    v36 = v31.times() do |v34|
        v35 = (v1[v34] = v34)
    end
    v38 = :v
    v37 = v26.new()
    v39 = (v1[v37] = v38)
    v2 = true
    v41 = v26.new()
    v42 = :w
    v43 = (v1[v41] = v42)
    v46 = v1.size()
    v45 = (v31 + 1)
    v47 = __assert(v46, v45)
    v52 = v1.keys()
    v51 = [*0, v41]
    v53 = __assert(v52, v51)
    v55 = v1[v41]
    v54 = :w
    v56 = __assert(v55, v54)
end
