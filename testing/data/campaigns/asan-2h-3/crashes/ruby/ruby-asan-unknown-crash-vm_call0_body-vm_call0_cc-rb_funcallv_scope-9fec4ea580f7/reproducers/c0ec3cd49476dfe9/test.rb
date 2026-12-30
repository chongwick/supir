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
    v7 = Float::EPSILON.times()
    v14 = v7.map() do
        v12 = Thread.new() do
            v10 = v3.wait_readable()
            next v10
        end
        next v12
    end
    v16 = sleep(0.5)
    v18 = v2.write(v4)
    v24 = "global-variable".count() do |v20|
    end
    v29 = v14.each() do |v26|
    end
    if v7
        begin
            v47 = Float::NAN.round((-2))
        rescue StandardError => v49
            if v47
                v55 = "wat? #{v14}"
                v56 = RuntimeError.new(v55)
                raise(v56)
            end
        end
        next "ok"
    else
        v36 = "only #{v24} of 3 waiters were woken"
        next v36
    end
end
v39 = v38.value()
v77 = 3.times()
v84 = v77.map() do
    v79 = proc do
        v80 = 9223372036854775807.wait_readable()
        next v80
    end
    v141 = 1
    seq_scope ||= binding
seq_scope.local_variable_set(:a, v141)
v143 = __opaque(seq_scope, "eval \"proc { |a=a| a }\"")
v141 = seq_scope.local_variable_get(:a)
    next v143
end
begin
    v137 = proc do |v138|
        v139 = v138.freeze()
        next v139
    end
    v112 = Float::NAN.round(Float::NAN)
rescue StandardError => v114
end
