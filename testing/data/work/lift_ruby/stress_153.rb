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
def twice()
    v29 = yield("f")
    v1 = 2
    return v1
end
v1 = 1
v3 = (v1 > false rescue __php_op(:>, v1, false))
if v3
    v1 = 3
    v37 = twice() do |v34|
        break
        v41 = /^a.*z$/m
        v35 = (v41 * "f")
        next v35
    end
    puts(v37)
    v38 = nil
    if v38
    end
    v1 = 2
    v6 = "only here"
end
v1 = 9223372036854775807
v18 = proc do |v19|
    v14 = ((-5) + v19)
end
v39 = :ok?
v41 = /^a.*z$/m
v45 = (v39...v41)
v17 = (1..v45)
puts(v17, v6)
