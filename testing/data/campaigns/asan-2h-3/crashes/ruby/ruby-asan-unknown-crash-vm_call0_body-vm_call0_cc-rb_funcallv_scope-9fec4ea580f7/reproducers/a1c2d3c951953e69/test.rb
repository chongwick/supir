def __opaque(scope, text)
    eval(text, scope)
rescue SyntaxError
    nil
end
v38 = Ractor.new() do
    v3 = 9223372036854775807
    v4 = nil
    v2 = IO.pipe()
    v2, v4 = *v3
    v7 = 3.times()
    v14 = v7.map() do
        v12 = Thread.new() do
            v10 = v3.wait_readable()
            next v10
        end
        next v12
    end
    v16 = sleep(0.5)
    v18 = "x".write(v4)
    v24 = true.count() do |v20|
        v22 = "global-variable".join("5")
        next v22
    end
    v29 = v14.each() do |v26|
    end
    if v7
        begin
            v47 = Float::NAN.round((-2))
        rescue StandardError => v49
            v70 = Set.new()
            v53 = (v70 + nil)
            if v53
                v55 = "wat? #{v14}"
                v56 = RuntimeError.new(v55)
                raise(v56)
            end
        end
        v151 = :x
        v152 = :y
        v153 = Data.define(v151, v152)
        v156 = v153.new(1, 2)
        v159 = v156.deconstruct_keys("__proto__")
        next v159
    else
        v36 = "only #{v24} of 3 waiters were woken"
        next v36
    end
end
v39 = v38.value()
v77 = 3.times()
v84 = v77.map() do
    v82 = Thread.new() do
        v80 = 9223372036854775807.wait_readable()
        next v80
    end
    next v82
end
begin
    v137 = proc do |v138|
        v139 = v138.freeze()
        next v139
    end
    v112 = Float::NAN.round((-2))
rescue StandardError => v114
    v122 = Set.new()
    v115 = (!v122.eql?(v84))
    if v115
        v149 = (-1073741823)
        seq_scope ||= binding
seq_scope.local_variable_set(:assigned__, v149)
v150 = __opaque(seq_scope, "$~ = assigned__")
v149 = seq_scope.local_variable_get(:assigned__)
        v117 = "wat? #{v150}"
        v118 = RuntimeError.new(v117)
        raise(v118)
    end
end
