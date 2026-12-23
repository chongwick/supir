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
def __math(op, left, right)
    if %i[& | ^ << >>].include?(op)
        left = __to_i(left)
        right = __to_i(right)
        right &= 31 if op == :<< || op == :>>
    end
    left.public_send(op, right)
end
def __php_op(op, left, right)
    return right.merge(left) if op == :+ && Hash === left && Hash === right
    __math(op, __num(left), __num(right))
rescue ZeroDivisionError
    raise
rescue StandardError
    0
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
v1 = 1
v3 = (v1 > 2 rescue __php_op(:>, v1, 2))
if v3
    v1 = 2
    v6 = "only here"
else
    v1 = 4
    def twice()
        v42 = yield(1)
        v44 = yield(2)
        return v44
    end
    v1 = ""
    return
end
v1 = 1
v14 = (-0.0)
v22 = (v14 < v3 rescue __php_op(:<, v14, v3))
v27 = 0
puts(v27)
v87 = nil
v39 = v22.each(&v87)
puts(v39, v6)
