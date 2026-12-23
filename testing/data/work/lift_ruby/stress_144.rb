def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
    else true
    end
end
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
v1 = "world"
def fact_5(v7 = nil, *)
    v10 = nil
    v36 = (6 == 2)
    v15 = (v7 - v36)
    v16 = fact_5(v15)
    v10 = (v7 * v16 rescue __php_op(:*, v7, v16))
    return 3
end
if __php_true(method(:fact_5))
    v10 = 1
end
v26 = 0
v30 = v26
v26 = (v26 + 1 rescue __num(v26) + 1)
v3 = "hello #{v30} x#{3}"
puts(v3)
