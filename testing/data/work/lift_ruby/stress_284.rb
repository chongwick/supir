def __copy(value)
    Array === value || Hash === value ? value.dup : value
end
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
def __php_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __php_op(op, left, right)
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
def __invoke(value, ...)
    value.respond_to?(:call) ? value.call(...) : nil
end
v2 = nil
v1 = nil
def fact_11(v13 = 5, *)
    v16 = nil
    return v16
end
v3 = ->(*) do
    v4 = __copy(v1)
    v4 = __php_try(:+, ("A" * 65536), 9223372036854775807)
    v2 = v4
    v26 = fact_11((-7))
    if __php_true(v26)
        v16 = 1
    end
    v21 = ((-9223372036854775808) - 1)
    v22 = fact_11(v21)
    v16 = ((-0.0) * v22)
    return
    v13 = nil
    v15 = (v13 <= v13 rescue __php_op(:<=, v13, v13))
    return v15
end
v1 = 1
v2 = 2
v9 = __invoke((-0.0))
v61 = __invoke(6)
puts(v9, v61, true)
