def __num(value)
    case value
    when Integer, Float then value
    when true then 1
    when String
        value = value[0, 64]
        value.include?(".") ? value.to_f : value.to_i
    else 0
    end
end
v1 = "world"
v24 = proc do |v25|
    v9 = proc do |v10|
        v48 = nil
        v68 = 0
        v74 = v68
        v68 = (v68 + 1 rescue __num(v68) + 1)
        v12 = (v74 == 3)
        if v12
            v102 = nil
            v104 = (v102 == 2)
            if v104
                next 0
                break
                next
            end
            next 0
        end
        v5 = 0
        v5 = (v5 << v10)
        v91 = (0 > 1)
        if v91
            break
            while __python_try(:<, (v48 = 0), 5)
                v53 = (4 == v68)
                if v53
                    break
                end
                v48 = (v48 + 1 rescue __num(v48) + 1)
                v101 = proc do |v102|
                    v97 = 0
                    v97 = (v97 + v102)
                end
            end
        end
    end
    v5 = 0
    v26 = (v25 * v5)
    next v26
end
def twice()
    v20 = yield(1)
    v32 = /^a.*z$/m
    v22 = yield(v32)
    return v22
end
v3 = "hello #{v1} x#{3}"
puts(v3)
