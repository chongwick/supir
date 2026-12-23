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
def __ushr(left, right)
    (__to_i(left) & 0xffffffff) >> (__to_i(right) & 31)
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
v16 = nil
def fact_11(v13 = (0 == 6), *)
    v16 = nil
    return v16
end
v1 = 1
v2 = 2
v3 = ->(*) do
    v4 = __copy(v1)
    v13 = nil
    v21 = (v13 - 1 rescue __php_op(:-, v13, 1))
    v22 = fact_11(v21)
    v40 = __ushr(0, v22)
    if v40
        v46 = nil
        raise(v46)
    end
    v4 = (v4 + 5 rescue __php_op(:+, v4, 5))
    v16 = __php_try(:*, v13, Float::INFINITY)
    return
    v2 = __copy(v4)
    return v4
end
v33 = 0
v52 = v33
v33 += 1
puts(v52, v1, v2)
if __php_true(9223372036854775807)
    v16 = 1
end
